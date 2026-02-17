using Microsoft.Extensions.Caching.Distributed;
using Monitor.Core;
using Newtonsoft.Json;
using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace Monitor.API.Services;

public class ResponseCacher(IDistributedCache cache)
{
    public async Task<Result<TResponse>> GetFromCacheOrFetch<TParams, TResponse>(
        TParams parameters,
        bool isForced,
        Func<Task<Result<TResponse>>> fetch,
        CancellationToken token,
        int ttlInMinutes = 5,
        [CallerMemberName] string caller = null)
    {
        var keyObj = new { caller, parameters };
        var serializedKeyObj = JsonConvert.SerializeObject(keyObj);
        var key = Convert.ToBase64String(MD5.HashData(Encoding.UTF8.GetBytes(serializedKeyObj)));

        if (!isForced)
        {
            var cached = await cache.GetString(key, token); 

            if (!cached.IsNullOrEmpty())
                return JsonConvert.DeserializeObject<TResponse>(cached);
        }

        var result = await fetch();

        if (result.IsFailure)
            return result;

        await cache.SetString(key, result.Value, TimeSpan.FromMinutes(ttlInMinutes), token);

        return result;
    }
}
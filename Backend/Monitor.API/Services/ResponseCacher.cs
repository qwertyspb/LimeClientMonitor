using Microsoft.Extensions.Caching.Distributed;
using Monitor.Core;
using Newtonsoft.Json;
using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text;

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
            var cached = await cache.GetAsync(key, token);

            if (cached?.Length > 0)
            {
                var cachedResult = Encoding.UTF8.GetString(cached);
                return JsonConvert.DeserializeObject<TResponse>(cachedResult);
            }
        }

        var result = await fetch();

        if (result.IsFailure)
            return result;

        var options = new DistributedCacheEntryOptions
            { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(ttlInMinutes) };
        var data = Encoding.UTF8.GetBytes(JsonConvert.SerializeObject(result.Value));
        await cache.SetAsync(key, data, options, token);

        return result;
    }
}
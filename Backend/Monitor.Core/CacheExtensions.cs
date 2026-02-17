using Microsoft.Extensions.Caching.Distributed;
using Newtonsoft.Json;
using System.Text;

namespace Monitor.Core;

public static class CacheExtensions
{
    public static async Task<string> GetString(this IDistributedCache cache, string key, CancellationToken token)
    {
        var cached = await cache.GetAsync(key, token);
        return cached?.Length > 0 ? Encoding.UTF8.GetString(cached) : null;
    }

    public static Task SetString<T>(this IDistributedCache cache, string key, T data,
        TimeSpan ttl, CancellationToken token)
    {
        var options = new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = ttl };
        var byteData = Encoding.UTF8.GetBytes(JsonConvert.SerializeObject(data));
        return cache.SetAsync(key, byteData, options, token);
    }
}
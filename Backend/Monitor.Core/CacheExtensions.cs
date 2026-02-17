using Microsoft.Extensions.Caching.Distributed;
using Newtonsoft.Json;
using System.Text;

namespace Monitor.Core;

public static class CacheExtensions
{
    extension(IDistributedCache cache)
    {
        public async Task<string> GetString(string key, CancellationToken token)
        {
            var cached = await cache.GetAsync(key, token);
            return cached?.Length > 0 ? Encoding.UTF8.GetString(cached) : null;
        }

        public Task SetString<T>(string key, T data,
            TimeSpan ttl, CancellationToken token)
        {
            var options = new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = ttl };
            var byteData = Encoding.UTF8.GetBytes(JsonConvert.SerializeObject(data));
            return cache.SetAsync(key, byteData, options, token);
        }
    }
}
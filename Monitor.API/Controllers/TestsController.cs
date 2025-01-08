using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Distributed;
using Monitor.Data;

namespace Monitor.API.Controllers;

[Route("[controller]")]
[ApiController]
public class TestsController : ControllerBase
{
    private readonly BorneoContext _context;
    private readonly IDistributedCache _cache;

    private const string CacheTestKey = "Test_Key";

    public TestsController(BorneoContext context, IDistributedCache cache)
    {
        _context = context;
        _cache = cache;
    }

    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetFirstProduct()
    {
        return Ok(await _context.Products.FirstOrDefaultAsync());
    }

    [HttpPost]
    [Route("[action]")]
    public async Task<IActionResult> AddToCache(string value, CancellationToken token)
    {
        var data = Encoding.UTF8.GetBytes(value);
        await _cache.SetAsync(CacheTestKey, data, token);

        return Ok();
    }

    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetFromCache(CancellationToken token)
    {
        var cached = await _cache.GetAsync(CacheTestKey, token);

        if (cached is null || cached.Length is 0)
            return NotFound();

        return Ok(Encoding.UTF8.GetString(cached));
    }

    [HttpDelete]
    [Route("[action]")]
    public async Task<IActionResult> RemoveFromCache(CancellationToken token)
    {
        var cached = await _cache.GetAsync(CacheTestKey, token);

        if (cached is null || cached.Length is 0)
            return Accepted();

        await _cache.RemoveAsync(CacheTestKey, token);
        return Ok();
    }
}
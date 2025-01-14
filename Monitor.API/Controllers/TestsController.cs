using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Distributed;
using System.Text;
using MediatR;
using Monitor.Domain.Requests;
using Swashbuckle.AspNetCore.Annotations;
using Monitor.Domain.Responses;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class TestsController(IDistributedCache cache, IMediator mediator, IConfiguration config)
    : MonitorBaseController(config)
{
    private const string CacheTestKey = "Test_Key";

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(TestResponse))]
    public async Task<IActionResult> GetFirstProduct(int productId)
    {
        var request = new TestRequest(ConnectionString)
        {
            Id = productId
        };

        var response = await mediator.Send(request);

        return Ok(response.Value);
    }

    [HttpPost]
    [Route("[action]")]
    public async Task<IActionResult> AddToCache(string value, CancellationToken token)
    {
        var data = Encoding.UTF8.GetBytes(value);
        await cache.SetAsync(CacheTestKey, data, token);

        return Ok();
    }

    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetFromCache(CancellationToken token)
    {
        var cached = await cache.GetAsync(CacheTestKey, token);

        if (cached is null || cached.Length is 0)
            return NotFound();

        return Ok(Encoding.UTF8.GetString(cached));
    }

    [HttpDelete]
    [Route("[action]")]
    public async Task<IActionResult> RemoveFromCache(CancellationToken token)
    {
        var cached = await cache.GetAsync(CacheTestKey, token);

        if (cached is null || cached.Length is 0)
            return Accepted();

        await cache.RemoveAsync(CacheTestKey, token);
        return Ok();
    }
}
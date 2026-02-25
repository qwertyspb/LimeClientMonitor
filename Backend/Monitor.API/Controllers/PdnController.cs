using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.API.Services;
using Monitor.Domain.Requests.Pdn;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
[Authorize]
public class PdnController(IMediator mediator, IMapper mapper, ResponseCacher cacher,
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsNotAppliedToApprovalsApiResponse))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsNotAppliedToApprovals(
        [FromQuery] ProductsNotAppliedToApprovalsApiRequest model, CancellationToken token)
    {
        var request = new ProductsNotAppliedToApprovalsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };

        var result =
            await cacher.GetFromCacheOrFetch(request, model.IsForced, () => mediator.Send(request, token), token);

        return result.Result(mapper.Map<ProductsNotAppliedToApprovalsApiResponse>);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsAppliedToApprovalsWithoutPdnApiResponse))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsAppliedToApprovalsWithoutPdn(
        [FromQuery] ProductsAppliedToApprovalsWithoutPdnApiRequest model, CancellationToken token)
    {
        var request = new ProductsAppliedToApprovalsWithoutPdnRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };

        var result =
            await cacher.GetFromCacheOrFetch(request, model.IsForced, () => mediator.Send(request, token), token);

        return result.Result(mapper.Map<ProductsAppliedToApprovalsWithoutPdnApiResponse>);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsWithoutPdnApiResponse))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsWithoutPdn(
        [FromQuery] ProductsWithoutPdnApiRequest model, CancellationToken token)
    {
        var request = new ProductsWithoutPdnRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };


        var result =
            await cacher.GetFromCacheOrFetch(request, model.IsForced, () => mediator.Send(request, token), token);

        return result.Result(mapper.Map<ProductsWithoutPdnApiResponse>);
    }
}
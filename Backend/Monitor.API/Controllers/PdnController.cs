using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.API.Services;
using Monitor.Core;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Responses.Pdn;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class PdnController(IMediator mediator, IMapper mapper, ResponseCacher cacher,
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsNotAppliedToApprovalsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsNotAppliedToApprovals(
        [FromQuery] ProductsNotAppliedToApprovalsApiRequest model, CancellationToken token)
    {
        var result =
            await cacher.GetFromCacheOrFetch(new { model.StartDate, model.EndDate }, model.IsForced, Fetch, token);

        return result.Result(mapper.Map<ProductsNotAppliedToApprovalsApiResponse[]>);

        Task<Result<ProductsNotAppliedToApprovalsResponse[]>> Fetch() =>
            mediator.Send(new ProductsNotAppliedToApprovalsRequest(ConnectionString)
            {
                StartDate = model.StartDate,
                EndDate = model.EndDate
            }, token);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsAppliedToApprovalsWithoutPdnApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsAppliedToApprovalsWithoutPdn(
        [FromQuery] ProductsAppliedToApprovalsWithoutPdnApiRequest model, CancellationToken token)
    {
        var result =
            await cacher.GetFromCacheOrFetch(new { model.StartDate, model.EndDate }, model.IsForced, Fetch, token);

        return result.Result(mapper.Map<ProductsAppliedToApprovalsWithoutPdnApiResponse[]>);

        Task<Result<ProductsAppliedToApprovalsWithoutPdnResponse[]>> Fetch() =>
            mediator.Send(new ProductsAppliedToApprovalsWithoutPdnRequest(ConnectionString)
            {
                StartDate = model.StartDate,
                EndDate = model.EndDate
            }, token);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsWithoutPdnApiResponse))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsWithoutPdn(
        [FromQuery] ProductsWithoutPdnApiRequest model, CancellationToken token)
    {
        var result =
            await cacher.GetFromCacheOrFetch(new { model.StartDate, model.EndDate }, model.IsForced, Fetch, token);

        return result.Result(mapper.Map<ProductsWithoutPdnApiResponse>);

        Task<Result<ProductsWithoutPdnResponse>> Fetch() =>
            mediator.Send(new ProductsWithoutPdnRequest(ConnectionString)
            {
                StartDate = model.StartDate,
                EndDate = model.EndDate
            }, token);
    }
}
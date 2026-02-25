using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.API.Services;
using Monitor.Common.Enums.Rcp;
using Monitor.Domain.Requests.Receipts;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
[Authorize]
public class ReceiptsController(
    IMediator mediator,
    IMapper mapper,
    ResponseCacher cacher,
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(PaymentsWoPrimaryReceiptsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetPaymentsWoPrimaryReceipts(
        [FromQuery] PaymentsWoPrimaryReceiptsApiRequest model,
        CancellationToken token)
    {
        var request = new FiscalEntitiesWoPrimaryReceiptsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate,
            FiscalEntityType = FiscalEntityType.Payment
        };

        var result = await cacher.GetFromCacheOrFetch(request, model.IsForced,
            () => mediator.Send(request, token), token);

        return result.Result(mapper.Map<PaymentsWoPrimaryReceiptsApiResponse[]>);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsWoPrimaryReceiptsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsWoPrimaryReceipts(
        [FromQuery] PaymentsWoPrimaryReceiptsApiRequest model,
        CancellationToken token)
    {
        var request = new FiscalEntitiesWoPrimaryReceiptsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate,
            FiscalEntityType = FiscalEntityType.Product
        };

        var result = await cacher.GetFromCacheOrFetch(request, model.IsForced,
            () => mediator.Send(request, token), token);

        return result.Result(mapper.Map<ProductsWoPrimaryReceiptsApiResponse[]>);
    }
}
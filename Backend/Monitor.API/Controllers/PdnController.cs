using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.Domain.Requests.Pdn;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class PdnController(IMediator mediator, IMapper mapper, 
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsNotAppliedToApprovalsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsNotAppliedToApprovals(
        [FromQuery] ProductsNotAppliedToApprovalsApiRequest model, CancellationToken token)
    {
        var request = new ProductsNotAppliedToApprovalsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };

        var result = await mediator.Send(request, token);

        return result.Result(mapper.Map<ProductsNotAppliedToApprovalsApiResponse[]>);
    }

    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsAppliedToApprovalsWithoutPdnApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsAppliedToApprovalsWithoutPdnRequest(
        [FromQuery] ProductsAppliedToApprovalsWithoutPdnApiRequest model, CancellationToken token)
    {
        var request = new ProductsAppliedToApprovalsWithoutPdnRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };

        var result = await mediator.Send(request, token);

        return result.Result(mapper.Map<ProductsAppliedToApprovalsWithoutPdnApiResponse[]>);
    }
}
using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.Domain.Requests;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class ApplicationsController(IMediator mediator, IMapper mapper, 
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(ProductsNotAppliedToApprovalsApiResponse))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetProductsNotAppliedToApprovals(CancellationToken token)
    {
        var result = await mediator.Send(new ProductsNotAppliedToApprovalsRequest(ConnectionString), token);
        return result.Result(mapper.Map<ProductsNotAppliedToApprovalsApiResponse>);
    }
}
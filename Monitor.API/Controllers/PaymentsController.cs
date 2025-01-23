using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.Domain.Requests;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class PaymentsController(IMediator mediator, IMapper mapper, 
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(DoubleSendPaymentsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetDoubleSendPayment(
        [FromQuery] DoubleSendPaymentsApiRequest model, CancellationToken token)
    {
        var request = new DoubleSendPaymentsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate,
            AllTimeQuery = model.AllTimeQuery
        };

        var result = await mediator.Send(request, token);

        return result.Result(mapper.Map<DoubleSendPaymentsApiResponse[]>);
    }
}
using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Extensions;
using Monitor.API.Models;
using Monitor.API.Services;
using Monitor.Core;
using Monitor.Domain.Requests.Payments;
using Monitor.Domain.Responses.Payments;
using Swashbuckle.AspNetCore.Annotations;

namespace Monitor.API.Controllers;

[Route("[controller]")]
[Authorize]
public class PaymentsController(IMediator mediator, IMapper mapper, ResponseCacher cacher,
    IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    [SwaggerResponse(200, Type = typeof(DoubleSendPaymentsApiResponse[]))]
    [SwaggerResponse(400)]
    public async Task<IActionResult> GetDoubleSendPayments(
        [FromQuery] DoubleSendPaymentsApiRequest model, CancellationToken token)
    {
        var result = await cacher.GetFromCacheOrFetch(new { model.StartDate, model.EndDate },
            model.IsForced, Fetch, token);

        return result.Result(mapper.Map<DoubleSendPaymentsApiResponse[]>);

        Task<Result<DoubleSendPaymentsResponse[]>> Fetch() =>
            mediator.Send(new DoubleSendPaymentsRequest(ConnectionString)
            {
                StartDate = model.StartDate,
                EndDate = model.EndDate
            }, token);
    }
}
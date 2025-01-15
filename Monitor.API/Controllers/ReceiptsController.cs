using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.API.Models;
using Monitor.Domain.Requests;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class ReceiptsController(IMediator mediator, IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetFiscalEntitiesWoPrimaryReceipts(
        [FromQuery] FiscalEntitiesWoPrimaryReceiptsApiRequest model,
        CancellationToken token)
    {
        var request = new FiscalEntitiesWoPrimaryReceiptsRequest(ConnectionString)
        {
            StartDate = model.StartDate,
            EndDate = model.EndDate
        };

        var result = await mediator.Send(request, token);

        return Result(result);
    }
}
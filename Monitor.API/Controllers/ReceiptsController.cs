using MediatR;
using Microsoft.AspNetCore.Mvc;
using Monitor.Domain.Requests;

namespace Monitor.API.Controllers;

[Route("[controller]")]
public class ReceiptsController(IMediator mediator, IConfiguration config) : MonitorBaseController(config)
{
    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetFiscalEntitiesWoReceipts(CancellationToken token)
    {
        var request = new FiscalEntitiesWoReceiptsRequest(ConnectionString);
        var result = await mediator.Send(request, token);

        return Ok(result);
    }
}
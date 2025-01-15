using Monitor.Core;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Requests;

public class FiscalEntitiesWoPrimaryReceiptsRequest(string project)
    : DataRequestBase<Result<FiscalEntitiesWoPrimaryReceiptsResponse>>(project)
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}
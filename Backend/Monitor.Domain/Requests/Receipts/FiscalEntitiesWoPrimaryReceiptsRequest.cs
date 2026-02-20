using Monitor.Common.Enums.Rcp;
using Monitor.Core;
using Monitor.Domain.Interfaces;
using Monitor.Domain.Responses.Receipts;

namespace Monitor.Domain.Requests.Receipts;

public class FiscalEntitiesWoPrimaryReceiptsRequest(string project)
    : DataRequestBase<Result<FiscalEntitiesWoPrimaryReceiptsResponse[]>>(project), IHaveDatePeriod
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public FiscalEntityType FiscalEntityType { get; set; }
}
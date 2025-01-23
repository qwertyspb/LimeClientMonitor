using Monitor.Core;
using Monitor.Domain.Interfaces;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Requests;

public class DoubleSendPaymentsRequest(string project) 
    : DataRequestBase<Result<DoubleSendPaymentsResponse[]>>(project), IHaveDatePeriod
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public bool AllTimeQuery { get; set; }
}
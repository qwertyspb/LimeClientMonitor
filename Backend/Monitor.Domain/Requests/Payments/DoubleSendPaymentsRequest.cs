using Monitor.Core;
using Monitor.Domain.Interfaces;
using Monitor.Domain.Responses.Payments;

namespace Monitor.Domain.Requests.Payments;

public class DoubleSendPaymentsRequest(string project) 
    : DataRequestBase<Result<DoubleSendPaymentsResponse[]>>(project), IHaveDatePeriod
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}
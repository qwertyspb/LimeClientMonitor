using Monitor.Core;
using Monitor.Domain.Interfaces;
using Monitor.Domain.Responses.Pdn;

namespace Monitor.Domain.Requests.Pdn;

public class ProductsAppliedToApprovalsWithoutPdnRequest(string project)
    : DataRequestBase<Result<ProductsAppliedToApprovalsWithoutPdnResponse[]>>(project), IHaveDatePeriod
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}
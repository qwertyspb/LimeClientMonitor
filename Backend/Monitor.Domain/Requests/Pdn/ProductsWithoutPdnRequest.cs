using Monitor.Core;
using Monitor.Domain.Interfaces;
using Monitor.Domain.Responses.Pdn;

namespace Monitor.Domain.Requests.Pdn;

public class ProductsWithoutPdnRequest(string project)
    : DataRequestBase<Result<ProductsWithoutPdnResponse>>(project), IHaveDatePeriod
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}
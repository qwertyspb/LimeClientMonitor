using Monitor.Core;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Requests;

public class ProductsNotAppliedToApprovalsRequest(string project)
    : DataRequestBase<Result<ProductsNotAppliedToApprovalsResponse>>(project)
{
}
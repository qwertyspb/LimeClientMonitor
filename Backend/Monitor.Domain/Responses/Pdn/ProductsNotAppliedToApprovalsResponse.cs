using Monitor.Domain.Responses.Pdn.Dto;

namespace Monitor.Domain.Responses.Pdn;

public class ProductsNotAppliedToApprovalsResponse
{
    public ProductNotAppliedToApprovalDto[] Products { get; set; } = [];
    public int Count => Products.Length;
}
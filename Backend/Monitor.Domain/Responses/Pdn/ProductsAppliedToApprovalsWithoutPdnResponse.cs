using Monitor.Domain.Responses.Pdn.Dto;

namespace Monitor.Domain.Responses.Pdn;

public class ProductsAppliedToApprovalsWithoutPdnResponse
{
    public ProductAppliedToApprovalWithoutPdnDto[] Products { get; set; } = [];
    public int Count => Products.Length;
}
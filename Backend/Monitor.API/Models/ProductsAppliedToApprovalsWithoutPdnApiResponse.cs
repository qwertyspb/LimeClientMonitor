namespace Monitor.API.Models;

public class ProductsAppliedToApprovalsWithoutPdnApiResponse
{
    public ProductAppliedToApprovalWithoutPdnApiDto[] Products { get; set; }
    public int Count { get; set; }
}
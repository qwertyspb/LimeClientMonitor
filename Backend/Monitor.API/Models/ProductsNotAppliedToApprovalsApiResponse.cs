namespace Monitor.API.Models;

public class ProductsNotAppliedToApprovalsApiResponse
{
    public ProductNotAppliedToApprovalApiDto[] Products { get; set; }
    public int Count { get; set; }
}
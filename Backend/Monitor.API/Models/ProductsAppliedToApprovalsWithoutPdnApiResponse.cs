namespace Monitor.API.Models;

public class ProductsAppliedToApprovalsWithoutPdnApiResponse
{
    public int ProductId { get; set; }
    public DateTime ProductCreatedOn { get; set; }
    public int ApplicationId { get; set; }
    public int? PdnRequestId { get; set; }
}
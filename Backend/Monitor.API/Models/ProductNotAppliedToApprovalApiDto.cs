namespace Monitor.API.Models;

public class ProductNotAppliedToApprovalApiDto
{
    public int ProductId { get; set; }
    public int ApplicationId { get; set; }
    public int ApprovalId { get; set; }
    public DateTime ProductCreatedOn { get; set; }
}
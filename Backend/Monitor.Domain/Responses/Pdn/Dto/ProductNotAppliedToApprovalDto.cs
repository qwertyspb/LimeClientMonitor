namespace Monitor.Domain.Responses.Pdn.Dto;

public class ProductNotAppliedToApprovalDto
{
    public int ProductId { get; set; }
    public int ApplicationId { get; set; }
    public int ApprovalId { get; set; }
    public DateTime ProductCreatedOn { get; set; }
}
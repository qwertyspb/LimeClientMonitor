namespace Monitor.Domain.Responses.Pdn.Dto;

public class ProductAppliedToApprovalWithoutPdnDto
{
    public int ProductId { get; set; }
    public DateTime ProductCreatedOn { get; set; }
    public int ApplicationId { get; set; }
    public int? PdnRequestId { get; set; }
}
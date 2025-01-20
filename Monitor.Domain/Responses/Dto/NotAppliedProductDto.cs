namespace Monitor.Domain.Responses.Dto;

public class NotAppliedProductDto
{
    public int ProductId { get; set; }
    public int ApplicationId { get; set; }
    public int ApprovalId { get; set; }
    public bool WillBeProcessByJob { get; set; }
}
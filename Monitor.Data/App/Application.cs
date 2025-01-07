namespace Monitor.Data.App;

public class Application
{
    public int Id { get; set; }

    public int ClientId { get; set; }

    public decimal Amount { get; set; }

    public int Period { get; set; }

    public bool IsDefault { get; set; }

    public int Status { get; set; }

    public int Stage { get; set; }

    public string? Uid { get; set; }

    public byte[]? Timestamp { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public bool? IsHighPdnConfirmed { get; set; }

    public int ApplicationSource { get; set; }

    public DateTime? ClientConfirmationDate { get; set; }

    public virtual ICollection<ApplicationApproval> ApplicationApprovals { get; set; } = new List<ApplicationApproval>();
}

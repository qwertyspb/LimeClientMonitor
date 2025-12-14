namespace Monitor.Data.App;

public class Application
{
    public int Id { get; set; }

    public int? ClientId { get; set; }

    public decimal Amount { get; set; }

    public int Period { get; set; }

    public bool IsDefault { get; set; }

    public int Status { get; set; }

    public int Stage { get; set; }

    public string Uid { get; set; }

    public byte[] Timestamp { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public bool? IsHighPdnConfirmed { get; set; }

    public DateTime? ClientConfirmationDate { get; set; }

    public int? OriginalApplicationId { get; set; }

    public DateTime? RescoringDate { get; set; }

    public int Initiator { get; set; }

    public bool NeedPostVerifierScoring { get; set; }

    public int LoanType { get; set; }

    public Guid ClientUid { get; set; }

    public int Origin { get; set; }

    public virtual ICollection<ApplicationApproval> ApplicationApprovals { get; set; } = new List<ApplicationApproval>();

    public virtual ICollection<Application> InverseOriginalApplication { get; set; } = new List<Application>();

    public virtual Application OriginalApplication { get; set; }
}

namespace Monitor.Data.App;

public class ApplicationApproval
{
    public int Id { get; set; }

    public int ApplicationId { get; set; }

    public DateTime ExpiryDate { get; set; }

    public bool CanUsed { get; set; }

    public int? ProductId { get; set; }

    public decimal MinAmount { get; set; }

    public decimal MaxAmount { get; set; }

    public int MinPeriod { get; set; }

    public int MaxPeriod { get; set; }

    public int ProductType { get; set; }

    public decimal PercentPerDay { get; set; }

    public decimal? ReductionFactor { get; set; }

    public int? ReductionFactorId { get; set; }

    public bool CanProlong { get; set; }

    public byte[] Timestamp { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public int CreditRobotProductType { get; set; }

    public decimal PenaltyPercent { get; set; }

    public bool RecommendedByScore { get; set; }

    public Guid? ModifiedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public bool IsPermanentPercent { get; set; }

    public virtual Application Application { get; set; }
}

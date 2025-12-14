namespace Monitor.Data.Prd;

public class Product
{
    public int Id { get; set; }

    public DateTime CreatedOn { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public Guid? ModifiedBy { get; set; }

    public byte[] Timestamp { get; set; }

    public string ContractNumber { get; set; }

    public int ClientId { get; set; }

    public string ConditionSnapshot { get; set; }

    public string Currency { get; set; }

    public decimal Amount { get; set; }

    public DateTime? StartedOn { get; set; }

    public int CalcStatus { get; set; }

    public DateTime LastSuccessCalcDate { get; set; }

    public int ProductType { get; set; }

    public bool IsPaused { get; set; }

    public string Uid { get; set; }

    public DateTime? MinRecalcDate { get; set; }

    public DateTime? AcceptedByCession { get; set; }

    public DateTime? LastGracePeriodStartDate { get; set; }

    public DateTime? LastGracePeriodEndDate { get; set; }

    public DateTime? TkLimitReachedDate { get; set; }

    public DateTime? OffBalanceDate { get; set; }

    public bool RollbackIsPossible { get; set; }

    public DateTime? StopAccrualsDate { get; set; }

    public virtual ICollection<OperationLog> OperationLogs { get; set; } = new List<OperationLog>();
}

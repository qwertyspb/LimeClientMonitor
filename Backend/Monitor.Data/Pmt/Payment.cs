namespace Monitor.Data.Pmt;

public class Payment
{
    public int Id { get; set; }

    public decimal Amount { get; set; }

    public int PaymentStatus { get; set; }

    public int PaymentType { get; set; }

    public string Order { get; set; }

    public string OrderDescription { get; set; }

    public string ContractNumber { get; set; }

    public DateTime? ProcessedOn { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public byte[] Timestamp { get; set; }

    public int PaymentWayId { get; set; }

    public decimal CommissionAmount { get; set; }

    public int CommissionType { get; set; }

    public int CounterpartyType { get; set; }

    public virtual PaymentWay PaymentWay { get; set; }
}

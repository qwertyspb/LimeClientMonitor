namespace Monitor.Data.Rcp;

public class FiscalEventLog
{
    public int Id { get; set; }

    public int FiscalEntityId { get; set; }

    public int ReceiptType { get; set; }

    public Guid? ExternalUid { get; set; }

    public string? Reason { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public byte[] Timestamp { get; set; } = null!;

    public int EventType { get; set; }

    public int FiscalEntityType { get; set; }
}

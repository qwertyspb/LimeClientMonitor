namespace Monitor.Data.Store;

public class Log
{
    public short Severity { get; set; }

    public string? ServiceUuid { get; set; }

    public Guid? CorrelationUuid { get; set; }

    public Guid? TransactionUuid { get; set; }

    public DateTime CreatedOn { get; set; }

    public string? Message { get; set; }

    public string? Error { get; set; }

    public bool? IsLogicError { get; set; }

    public long Id { get; set; }

    public string? NodeId { get; set; }
}

namespace Monitor.Data.Store;

public class IntegrationMessageLog
{
    public int Id { get; set; }

    public Guid MessageUuid { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime CreatedOn { get; set; }

    public string? ServiceUuid { get; set; }

    public Guid CorrelationUuid { get; set; }

    public string? Conversation { get; set; }

    public bool IsIncoming { get; set; }

    public int MessageType { get; set; }

    public string? Type { get; set; }

    public string? Payload { get; set; }
}

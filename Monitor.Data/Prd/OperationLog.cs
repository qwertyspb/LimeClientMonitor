namespace Monitor.Data.Prd;

public class OperationLog
{
    public int Id { get; set; }

    public byte[] Timestamp { get; set; }

    public DateTime OperationDate { get; set; }

    public string CommandType { get; set; }

    public string CommandSnapshot { get; set; }

    public int? OperationId { get; set; }

    public int ProductId { get; set; }

    public bool Suspended { get; set; }

    public string OperationFullName { get; set; }

    public int Number { get; set; }

    public virtual Product Product { get; set; }
}

namespace Monitor.Data.Pmt;

public class Route
{
    public int Id { get; set; }

    public int Provider { get; set; }

    public int Way { get; set; }

    public int Direction { get; set; }

    public bool IsEnabled { get; set; }

    public bool IsDeleted { get; set; }

    public int Proportion { get; set; }

    public byte[]? Timestamp { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public bool IsVisible { get; set; }

    public virtual ICollection<PaymentWay> PaymentWays { get; set; } = new List<PaymentWay>();
}

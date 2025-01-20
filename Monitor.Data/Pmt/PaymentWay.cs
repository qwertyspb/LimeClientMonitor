namespace Monitor.Data.Pmt;

public class PaymentWay
{
    public int Id { get; set; }

    public string? Description { get; set; }

    public bool IsEnabled { get; set; }

    public byte[] Timestamp { get; set; } = null!;

    public int CommissionType { get; set; }

    public int Assignment { get; set; }

    public string? OfferLink { get; set; }

    public int RouteId { get; set; }

    public int CounterpartyType { get; set; }

    public virtual Route Route { get; set; } = null!;
}

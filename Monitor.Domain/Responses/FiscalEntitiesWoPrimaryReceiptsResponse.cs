namespace Monitor.Domain.Responses;

public class FiscalEntitiesWoPrimaryReceiptsResponse
{
    public List<int> PaymentIds { get; set; }
    public List<int> ProductIds { get; set; }
}
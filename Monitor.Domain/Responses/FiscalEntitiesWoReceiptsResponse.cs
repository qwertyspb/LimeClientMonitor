namespace Monitor.Domain.Responses;

public class FiscalEntitiesWoReceiptsResponse
{
    public List<int> PaymentIds { get; set; }
    public List<int> ProductIds { get; set; }
}
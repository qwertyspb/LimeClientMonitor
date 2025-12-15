namespace Monitor.API.Models;

public class FiscalEntitiesWoPrimaryReceiptsApiResponse
{
    public List<FiscalEntityWoReceiptApiDto> Payments { get; set; }
    public List<FiscalEntityWoReceiptApiDto> Products { get; set; }
}
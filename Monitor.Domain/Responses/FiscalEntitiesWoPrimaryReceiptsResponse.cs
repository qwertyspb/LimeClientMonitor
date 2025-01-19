using Monitor.Domain.Requests.Dto;

namespace Monitor.Domain.Responses;

public class FiscalEntitiesWoPrimaryReceiptsResponse
{
    public List<FiscalEntityWoReceiptDto> Payments { get; set; }
    public List<FiscalEntityWoReceiptDto> Products { get; set; }
}
using Monitor.Common.Enums.Pmt;

namespace Monitor.API.Models;

public class DoubleSendPaymentApiDto
{
    public int PaymentId { get; set; }
    public PaymentWayType PaymentWayType { get; set; }
    public CounterpartyType CounterpartyType { get; set; }
    public DateTime? ProcessedOn { get; set; }
}
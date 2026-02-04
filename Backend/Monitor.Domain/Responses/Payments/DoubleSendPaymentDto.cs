using Monitor.Common.Enums.Pmt;

namespace Monitor.Domain.Responses.Payments;

public class DoubleSendPaymentDto
{
    public int PaymentId { get; set; }
    public PaymentWayType PaymentWayType { get; set; }
    public CounterpartyType CounterpartyType { get; set; }
    public DateTime? ProcessedOn { get; set; }
}
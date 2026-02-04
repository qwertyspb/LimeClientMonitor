namespace Monitor.Domain.Responses.Payments;

public class DoubleSendPaymentsResponse
{
    public string ContractNumber { get; set; }

    public DoubleSendPaymentDto[] Payments { get; set; }
}
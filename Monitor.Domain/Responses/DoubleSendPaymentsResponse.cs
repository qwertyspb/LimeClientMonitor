namespace Monitor.Domain.Responses;

public class DoubleSendPaymentsResponse
{
    public string ContractNumber { get; set; }
    public int[] PaymentIds { get; set; }
}
namespace Monitor.API.Models;

public class DoubleSendPaymentsApiResponse
{
    public string ContractNumber { get; set; }
    public int[] PaymentIds { get; set; }
}
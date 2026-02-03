namespace Monitor.API.Models;

public class DoubleSendPaymentsApiResponse
{
    public string ContractNumber { get; set; }
    public DoubleSendPaymentApiDto[] Payments { get; set; }
}
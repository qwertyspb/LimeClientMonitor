using Monitor.Domain.Responses.Dto;

namespace Monitor.Domain.Responses;

public class DoubleSendPaymentsResponse
{
    public string ContractNumber { get; set; }

    public DoubleSendPaymentDto[] Payments { get; set; }
}
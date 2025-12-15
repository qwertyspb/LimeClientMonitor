using Monitor.Common.Enums.Pmt;

namespace Monitor.Domain.Helpers;

public class PaymentHelper
{
    public static readonly PaymentStatus[] SuccessfulStatuses =
    [
        PaymentStatus.Success,
        PaymentStatus.Accounted
    ];
}
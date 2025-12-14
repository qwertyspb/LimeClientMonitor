namespace Monitor.Common.Enums.Pmt;

public enum PaymentStatus
{
    Undefined = 0,
    Created = 1,
    Fail = 2,
    Success = 3,
    Process = 4,
    Accounted = 5,
    Declined = 6,
    RefundProcess = 7,
    Refunded = 8,
    RefundDeclined = 9,
    Defect = 10
}
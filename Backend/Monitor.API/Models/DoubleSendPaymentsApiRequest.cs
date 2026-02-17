namespace Monitor.API.Models;

public class DoubleSendPaymentsApiRequest
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public bool IsForced { get; set; }
}
    
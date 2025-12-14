namespace Monitor.Domain.Interfaces;

public interface IHaveDatePeriod
{
    DateTime StartDate { get; set; }
    DateTime EndDate { get; set; }
}
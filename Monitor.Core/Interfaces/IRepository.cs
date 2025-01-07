namespace Monitor.Core.Interfaces;

public interface IRepository<out T> where T : class
{
    IQueryable<T> Query(bool noTracking = false);
}
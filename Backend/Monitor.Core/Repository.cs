using Microsoft.EntityFrameworkCore;
using Monitor.Core.Interfaces;

namespace Monitor.Core;

public class Repository<T>(DbContext context) : IRepository<T>
    where T : class
{
    public IQueryable<T> Query(bool noTracking = false)
    {
        var set = context.Set<T>();
        return noTracking
            ? set.AsNoTracking()
            : set.AsQueryable();
    }
}
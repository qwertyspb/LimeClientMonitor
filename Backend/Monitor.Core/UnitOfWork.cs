using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Monitor.Core.Interfaces;

namespace Monitor.Core;

public class UnitOfWork<TContext>(TContext context) : IUnitOfWork
    where TContext : DbContext
{
    private bool _disposed;

    public virtual void Dispose(bool disposing)
    {
        if (!_disposed)
            if (disposing)
                context?.Dispose();

        _disposed = true;
    }

    public void Dispose()
    {
        Dispose(true);
        GC.SuppressFinalize(this);
    }

    public IRepository<T> GetRepository<T>() where T : class =>
        new Repository<T>(context);

    public DatabaseFacade Database => context.Database;
}
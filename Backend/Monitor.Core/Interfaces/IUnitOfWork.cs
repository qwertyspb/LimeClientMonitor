using Microsoft.EntityFrameworkCore.Infrastructure;

namespace Monitor.Core.Interfaces;

public interface IUnitOfWork : IDisposable
{
    IRepository<T> GetRepository<T>() where T : class;
    DatabaseFacade Database { get; }
}
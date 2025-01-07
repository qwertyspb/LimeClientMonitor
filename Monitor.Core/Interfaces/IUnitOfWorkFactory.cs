namespace Monitor.Core.Interfaces;

public interface IUnitOfWorkFactory
{
    IUnitOfWork Create(string connectionString, string dbContextName);
}
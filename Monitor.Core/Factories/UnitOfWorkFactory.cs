using Monitor.Core.Interfaces;

namespace Monitor.Core.Factories;

public class UnitOfWorkFactory(UnitOfWorkFactoryOptions options) : IUnitOfWorkFactory
{
    public IUnitOfWork Create(string connectionString, string dbContextName = null)
    {
        var action = options.Get(dbContextName);
        return action(connectionString);
    }
}
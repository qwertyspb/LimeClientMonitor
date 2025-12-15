using Monitor.Core.Interfaces;

namespace Monitor.Core.Factories;

public class UnitOfWorkFactoryOptions
{
    private readonly Dictionary<string, Func<string, IUnitOfWork>> _options = new();

    public void Add(string dbContextName, Func<string, IUnitOfWork> action) =>
        _options.Add(dbContextName, action);

    public Func<string, IUnitOfWork> Get(string dbContextName) =>
        string.IsNullOrEmpty(dbContextName) ? _options.First().Value : _options[dbContextName];
}
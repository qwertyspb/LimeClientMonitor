using Microsoft.EntityFrameworkCore;

namespace Monitor.Core.Factories;

public class UnitOfWorkFactoryOptionsBuilder
{
    private readonly UnitOfWorkFactoryOptions _options = new();

    public UnitOfWorkFactoryOptionsBuilder AddDbContext<TContext>()
        where TContext : DbContext
    {
        var contextName = typeof(TContext).Name;

        _options.Add(contextName, connectionString =>
        {
            var optBuilder = new DbContextOptionsBuilder<TContext>()
                .UseSqlServer(connectionString, opt =>
                {
                    opt.CommandTimeout(300);
                    opt.EnableRetryOnFailure(
                        maxRetryCount: 5,
                        maxRetryDelay: TimeSpan.FromSeconds(10),
                        errorNumbersToAdd: null);
                });

            var context = (TContext)Activator.CreateInstance(typeof(TContext), optBuilder.Options);

            return new UnitOfWork<TContext>(context);
        });

        return this;
    }

    public UnitOfWorkFactoryOptions Build() => _options;
}
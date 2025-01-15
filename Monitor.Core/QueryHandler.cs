using FluentValidation;
using MediatR;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Logging;
using Monitor.Core.Interfaces;

namespace Monitor.Core;

public abstract class QueryHandler<TRequest, TResponse> : IRequestHandler<TRequest, TResponse>, ISetUnitOfWork
    where TRequest : RequestBase<TResponse>
    where TResponse : Result
{
    private readonly HandlerContext _context;
    private IUnitOfWork _unitOfWork;

    protected ILogger Logger { get; }

    protected QueryHandler(HandlerContext context)
    {
        _context = context;
        Logger = _context.LoggerFactory?.CreateLogger(GetType());
    }

    protected abstract Task<TResponse> Invoke(TRequest request, CancellationToken token);

    protected abstract TResponse ErrorHandler(Exception e);

    protected virtual Result<TValue> Failure<TValue>(Exception e)
    {
        var code = e switch
        {
            ValidationException => "Error.Validation",
            _ => "Error.Sql"
        };
        return Result.Failure<TValue>(new Error(code, e.Message));
    }

    public async Task<TResponse> Handle(TRequest request, CancellationToken token)
    {
        _unitOfWork = _context.Factory.Create(request.Project, request.ContextName);
        using (_unitOfWork)
        {
            using var cts = CancellationTokenSource.CreateLinkedTokenSource(token);
            try
            {
                var allAssemblies = AppDomain.CurrentDomain.GetAssemblies();
                var validatorType = allAssemblies
                    .SelectMany(a => a.GetTypes())
                    .FirstOrDefault(t => t.IsSubclassOf(typeof(AbstractValidator<TRequest>)) && !t.IsAbstract);

                if (validatorType != null)
                {
                    var validator = (IValidator<TRequest>)Activator.CreateInstance(validatorType);
                    request.Validate<TRequest, TResponse>(validator);
                }

                return await Invoke(request, cts.Token);
            }
            //catch (ValidationException ve)
            //{
            //    Logger.LogError(ve.Message);
            //    return ErrorHandler(ve);
            //}
            catch (Exception e)
            {
                return ErrorHandler(e);
            }
        }
    }

    protected IQueryable<T> Query<T>() where T : class
    {
        return _unitOfWork?.GetRepository<T>().Query(true);
    }

    protected IEnumerable<T> RawSqlQuery<T>(string query)
        where T : class, new() =>
        RawSqlQueryInternal<T>(_unitOfWork.Database, query);
    
    protected Task<List<T>> RawSqlQueryAsync<T>(string query, CancellationToken token = default)
        where T : class, new() =>
        RawSqlQueryInternalAsync<T>(_unitOfWork.Database, query, token);

    protected virtual IEnumerable<T> RawSqlQueryInternal<T>(DatabaseFacade database, string query)
        where T : class, new()
    {
        throw new NotImplementedException();
    }

    protected virtual Task<List<T>> RawSqlQueryInternalAsync<T>(DatabaseFacade database, string query,
        CancellationToken token = default)
        where T : class, new()
    {
        throw new NotImplementedException();
    }

    protected async Task<TResponse1> RunQuery<TRequest1, TResponse1>(
        Func<HandlerContext, QueryHandler<TRequest1, TResponse1>> queryFactory,
        TRequest1 request, CancellationToken token)
        where TRequest1 : RequestBase<TResponse1>
        where TResponse1 : Result
    {
        var handler = queryFactory(_context);
        ((ISetUnitOfWork)handler).SetUow(_unitOfWork);

        using var cts = CancellationTokenSource.CreateLinkedTokenSource(token);
        return await handler.Invoke(request, cts.Token);
    }

    void ISetUnitOfWork.SetUow(IUnitOfWork uow) => _unitOfWork = uow;
}
using System.Text.Json;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Monitor.Core;

public class LoggingPipelineBehavior<TRequest, TResponse>(ILogger<LoggingPipelineBehavior<TRequest, TResponse>> logger)
    : IPipelineBehavior<TRequest, TResponse>
    where TRequest : IRequest<TResponse>
    where TResponse : Result
{
    public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next,
        CancellationToken token)
    {
        if (logger.IsEnabled(LogLevel.Information))
            logger.LogInformation("Starting request {@RequestName}, {@DateTimeUtc}", typeof(TRequest).Name,
                DateTime.UtcNow);

        if (logger.IsEnabled(LogLevel.Debug))
            logger.LogDebug("Payload: {@Payload}", JsonSerializer.Serialize(request));

        var result = await next();

        if (result.IsFailure)
        {
            logger.LogError("Request failure {@RequestName}, {@Error}, {@DateTimeUtc}", typeof(TRequest).Name,
                result.Error, DateTime.UtcNow);
        }

        if (logger.IsEnabled(LogLevel.Information))
            logger.LogInformation("Completed request {@RequestName}, {@DateTimeUtc}", typeof(TRequest).Name,
                DateTime.UtcNow);

        return result;
    }
}
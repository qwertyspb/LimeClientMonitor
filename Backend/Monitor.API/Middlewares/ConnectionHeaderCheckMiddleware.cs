using Microsoft.Extensions.Primitives;
using Monitor.Common.Constants;

namespace Monitor.API.Middlewares;

public class ConnectionHeaderCheckMiddleware(RequestDelegate next)
{
    private const string DefaultValue = "LimeData";

    public async Task InvokeAsync(HttpContext context)
    {
        var values = context.Request.Headers[AppConstants.ConnectionStringHeader];

        if (values == StringValues.Empty || string.IsNullOrEmpty(values[0]))
            context.Request.Headers[AppConstants.ConnectionStringHeader] = DefaultValue;

        await next(context);
    }
}
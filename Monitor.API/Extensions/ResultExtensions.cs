using Microsoft.AspNetCore.Mvc;
using Monitor.Core;

namespace Monitor.API.Extensions;

public static class ResultExtensions
{
    public static IActionResult Result<T>(this Result<T> result)
        => result.IsSuccess
            ? new OkObjectResult(result.Value)
            : new BadRequestObjectResult(result.Error);

    public static IActionResult Result<T, TResult>(this Result<T> result, Func<T, TResult> map)
        => result.IsSuccess
            ? new OkObjectResult(map(result.Value))
            : new BadRequestObjectResult(result.Error);
}
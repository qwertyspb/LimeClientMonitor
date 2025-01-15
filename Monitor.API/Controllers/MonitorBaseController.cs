using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Primitives;
using Monitor.Common.Constants;
using Monitor.Common.Enums;
using Monitor.Core;

namespace Monitor.API.Controllers;

[ApiController]
public abstract class MonitorBaseController(IConfiguration config) : ControllerBase
{
    private string _connectionString;
    protected string ConnectionString => GetConnectionString();

    private string GetConnectionString()
    {
        if (!string.IsNullOrEmpty(_connectionString))
            return _connectionString;

        var values = Request.Headers[AppConstants.ConnectionStringHeader];
        
        var value = values == StringValues.Empty || string.IsNullOrEmpty(values[0])
            ? string.Empty
            : values[0];

        if (string.IsNullOrEmpty(value) || !Enum.TryParse<DatabaseConnectionType>(value, out var connectionType))
            _connectionString = string.Empty;
        else
            _connectionString = config.GetConnectionString(connectionType.ToString("G"));

        return _connectionString;
    }

    protected IActionResult Result<T>(Result<T> result)
        => result.IsSuccess ? Ok(result.Value) : BadRequest(result.Error);
}
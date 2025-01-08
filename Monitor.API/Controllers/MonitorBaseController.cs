using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Primitives;
using Monitor.Constants;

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

        if (string.IsNullOrEmpty(value) || !Enum.TryParse<DatabaseConnectionKeyType>(value, out var connectionType))
            connectionType = DatabaseConnectionKeyType.LimeBorneo;

        _connectionString = config.GetConnectionString(connectionType.ToString("G"));
        return _connectionString;
    }
}
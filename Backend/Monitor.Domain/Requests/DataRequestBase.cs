using Monitor.Core;
using Monitor.Data;

namespace Monitor.Domain.Requests;

public class DataRequestBase<TResponse>(string project) : RequestBase<TResponse>(project)
{
    public override string ContextName => nameof(BorneoContext);
}
using Monitor.Core;
using Monitor.Data;

namespace Monitor.Domain;

public class DataRequestBase<TResponse>(string project) : RequestBase<TResponse>(project)
{
    public override string ContextName => nameof(BorneoContext);
}
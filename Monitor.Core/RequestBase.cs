using MediatR;

namespace Monitor.Core;

public abstract class RequestBase<TResponse> : IRequest<TResponse>
{
    public string Project { get; set; }
    public abstract string ContextName { get; }
}
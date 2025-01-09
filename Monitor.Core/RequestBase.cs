using MediatR;

namespace Monitor.Core;

public abstract class RequestBase<TResponse>(string project) : IRequest<TResponse>
{
    public string Project { get; set; } = project;
    public abstract string ContextName { get; }
}
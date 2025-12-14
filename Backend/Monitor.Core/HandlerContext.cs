using MediatR;
using Microsoft.Extensions.Logging;
using Monitor.Core.Interfaces;

namespace Monitor.Core;

public class HandlerContext(IUnitOfWorkFactory unitOfWorkFactory, IMediator mediator, ILoggerFactory loggerFactory)
{
    public IUnitOfWorkFactory Factory { get; set; } = unitOfWorkFactory;
    public IMediator Mediator { get; set; } = mediator;
    public ILoggerFactory LoggerFactory { get; set; } = loggerFactory;
}
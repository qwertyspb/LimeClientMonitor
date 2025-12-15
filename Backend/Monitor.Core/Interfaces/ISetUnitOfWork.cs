namespace Monitor.Core.Interfaces;

public interface ISetUnitOfWork
{
    void SetUow(IUnitOfWork uow);
}
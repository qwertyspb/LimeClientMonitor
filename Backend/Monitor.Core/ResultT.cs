namespace Monitor.Core;

public class Result<TValue> : Result
{
    protected internal Result(TValue value, bool isSuccess, Error error)
        : base(isSuccess, error) => Value = value;

    public TValue Value => IsSuccess
        ? field
        : throw new InvalidOperationException("The value of failure result can not be accessed.");

    public static implicit operator Result<TValue>(TValue value) => Create(value);
}
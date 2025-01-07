namespace Monitor.Core.Interfaces;

public interface IValidationResult
{
    public Error[] Errors { get; }

    public static readonly Error
        ValidationError = new("Error.RequestValidation", "The request has a validation error.");
}
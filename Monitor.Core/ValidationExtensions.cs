using FluentValidation;

namespace Monitor.Core;

public static class ValidationExtensions
{
    public static void Validate<TRequest, TResponse>(this TRequest request, IValidator<TRequest> validator) 
        where TRequest : RequestBase<TResponse>
        where TResponse : Result
    {
        var result = validator.Validate(request);

        if (!result.IsValid)
            throw new ValidationException(result.Errors);
    }
}
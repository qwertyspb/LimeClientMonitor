using FluentValidation;
using Monitor.Domain.Interfaces;

namespace Monitor.Domain.Validators.General;

public class DatePeriodValidator : AbstractValidator<IHaveDatePeriod>
{
    public DatePeriodValidator(TimeSpan? allowedSpan = null)
    {
        RuleFor(x => x.StartDate)
            .NotEmpty();
        RuleFor(x => x.EndDate)
            .NotEmpty();

        RuleFor(x => x.StartDate)
            .LessThanOrEqualTo(x => x.EndDate);

        if (allowedSpan.HasValue)
            RuleFor(x => x)
                .Must(x => x.EndDate - x.StartDate <= allowedSpan.Value)
                .WithMessage($"Запрашиваемый период не должен превышать {GetSpanMessage(allowedSpan.Value)}.");
    }

    private static string GetSpanMessage(TimeSpan span)
        => span switch
        {
            _ when span.Days > 0 => $"{span.Days} дн.",
            _ when span.Hours > 0 => $"{span.Hours} ч.",
            _ when span.Minutes > 0 => $"{span.Minutes} мин.",
            _ => span.ToString(),
        };
}
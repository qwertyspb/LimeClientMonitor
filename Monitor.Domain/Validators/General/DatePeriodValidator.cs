using FluentValidation;
using Monitor.Domain.Interfaces;

namespace Monitor.Domain.Validators.General;

public class DatePeriodValidator : AbstractValidator<IHaveDatePeriod>
{
    public DatePeriodValidator()
    {
        RuleFor(x => x.StartDate)
            .NotEmpty();
        RuleFor(x => x.EndDate)
            .NotEmpty();

        RuleFor(x => x.StartDate)
            .LessThanOrEqualTo(x => x.EndDate);
    }
}
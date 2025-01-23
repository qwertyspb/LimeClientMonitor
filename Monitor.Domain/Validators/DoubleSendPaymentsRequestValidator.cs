using FluentValidation;
using Monitor.Domain.Requests;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators;

public class DoubleSendPaymentsRequestValidator : AbstractValidator<DoubleSendPaymentsRequest>
{
    public DoubleSendPaymentsRequestValidator()
    {
        When(x => !x.AllTimeQuery, () =>
            RuleFor(x => x)
                .SetValidator(new DatePeriodValidator(TimeSpan.FromDays(30))));
    }
}
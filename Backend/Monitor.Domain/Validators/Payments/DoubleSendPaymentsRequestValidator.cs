using FluentValidation;
using Monitor.Domain.Requests.Payments;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators.Payments;

public class DoubleSendPaymentsRequestValidator : AbstractValidator<DoubleSendPaymentsRequest>
{
    public DoubleSendPaymentsRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator());
    }
}
using FluentValidation;
using Monitor.Domain.Requests;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators;

public class FiscalEntitiesWoPrimaryReceiptsRequestValidator : AbstractValidator<FiscalEntitiesWoPrimaryReceiptsRequest>
{
    public FiscalEntitiesWoPrimaryReceiptsRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator(TimeSpan.FromDays(180)));
    }
}
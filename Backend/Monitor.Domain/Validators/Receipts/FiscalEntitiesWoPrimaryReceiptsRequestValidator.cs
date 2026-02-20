using FluentValidation;
using Monitor.Domain.Requests.Receipts;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators.Receipts;

public class FiscalEntitiesWoPrimaryReceiptsRequestValidator : AbstractValidator<FiscalEntitiesWoPrimaryReceiptsRequest>
{
    public FiscalEntitiesWoPrimaryReceiptsRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator());

        RuleFor(x => x.FiscalEntityType)
            .NotEmpty()
            .IsInEnum();
    }
}
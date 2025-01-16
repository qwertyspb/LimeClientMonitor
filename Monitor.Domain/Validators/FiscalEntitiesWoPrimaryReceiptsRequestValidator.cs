using FluentValidation;
using Monitor.Domain.Requests;

namespace Monitor.Domain.Validators;

public class FiscalEntitiesWoPrimaryReceiptsRequestValidator : AbstractValidator<FiscalEntitiesWoPrimaryReceiptsRequest>
{
    public FiscalEntitiesWoPrimaryReceiptsRequestValidator()
    {
        RuleFor(x => x.StartDate)
            .NotEmpty();
        RuleFor(x => x.EndDate)
            .NotEmpty();

        RuleFor(x => x.StartDate)
            .LessThanOrEqualTo(x => x.EndDate);
    }
}
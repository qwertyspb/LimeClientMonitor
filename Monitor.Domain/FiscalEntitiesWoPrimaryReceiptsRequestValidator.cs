using FluentValidation;
using Monitor.Domain.Requests;

namespace Monitor.Domain;

public class FiscalEntitiesWoPrimaryReceiptsRequestValidator : AbstractValidator<FiscalEntitiesWoPrimaryReceiptsRequest>
{
    public FiscalEntitiesWoPrimaryReceiptsRequestValidator()
    {
        RuleFor(x => x.StartDate)
            .LessThanOrEqualTo(x => x.EndDate);
    }
}
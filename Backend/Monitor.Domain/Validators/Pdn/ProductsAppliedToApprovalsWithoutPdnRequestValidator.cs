using FluentValidation;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators.Pdn;

public class
    ProductsAppliedToApprovalsWithoutPdnRequestValidator : AbstractValidator<
    ProductsAppliedToApprovalsWithoutPdnRequest>
{
    public ProductsAppliedToApprovalsWithoutPdnRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator(TimeSpan.FromDays(32)));
    }
}
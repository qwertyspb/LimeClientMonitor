using FluentValidation;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators.Pdn;

public class ProductsNotAppliedToApprovalsRequestValidator : AbstractValidator<ProductsNotAppliedToApprovalsRequest>
{
    public ProductsNotAppliedToApprovalsRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator(TimeSpan.FromDays(32)));
    }
}
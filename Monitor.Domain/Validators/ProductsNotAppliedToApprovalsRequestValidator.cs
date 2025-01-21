using FluentValidation;
using Monitor.Domain.Requests;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators;

public class ProductsNotAppliedToApprovalsRequestValidator : AbstractValidator<ProductsNotAppliedToApprovalsRequest>
{
    public ProductsNotAppliedToApprovalsRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator(TimeSpan.FromDays(10)));
    }
}
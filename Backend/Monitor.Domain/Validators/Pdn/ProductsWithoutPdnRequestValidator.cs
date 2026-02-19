using FluentValidation;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Validators.General;

namespace Monitor.Domain.Validators.Pdn;

public class ProductsWithoutPdnRequestValidator : AbstractValidator<ProductsWithoutPdnRequest>
{
    public ProductsWithoutPdnRequestValidator()
    {
        RuleFor(x => x)
            .SetValidator(new DatePeriodValidator());
    }
}
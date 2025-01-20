using Monitor.Domain.Responses.Dto;

namespace Monitor.Domain.Responses;

public class ProductsNotAppliedToApprovalsResponse
{
    public List<NotAppliedProductDto> NotAppliedProducts { get; set; }
}
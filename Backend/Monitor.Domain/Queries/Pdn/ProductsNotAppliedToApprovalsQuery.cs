using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.App;
using Monitor.Data.Prd;
using Monitor.Domain.Helpers;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Responses.Pdn;
using Monitor.Domain.Responses.Pdn.Dto;

namespace Monitor.Domain.Queries.Pdn;

public class ProductsNotAppliedToApprovalsQuery(HandlerContext context)
    : QueryHandler<ProductsNotAppliedToApprovalsRequest, Result<ProductsNotAppliedToApprovalsResponse>>(context)
{
    protected override async Task<Result<ProductsNotAppliedToApprovalsResponse>> Invoke(
        ProductsNotAppliedToApprovalsRequest request, CancellationToken token)
    {
        var products = Query<Product>();
        var applications = Query<Application>();

        var query =
            from p in products
            join a in applications on p.Uid equals a.Uid
            where p.CreatedOn >= request.StartDate && p.CreatedOn < request.EndDate
                                       && a.ApplicationApprovals.All(x => !x.ProductId.HasValue)
            select new
            {
                ProductId = p.Id,
                ProductCreatedOn = p.CreatedOn,
                ApplicationId = a.Id,

                CommandSnapshot = p.OperationLogs
                    .OrderBy(x => x.OperationDate)
                    .Select(x => x.CommandSnapshot)
                    .FirstOrDefault()
            };

        var prds = await query.ToListAsync(token);

        if (prds.Count is 0)
            return new ProductsNotAppliedToApprovalsResponse();

        var data = prds
            .DistinctBy(x => x.ProductId)
            .Select(x => new
            {
                x.ProductId,
                x.ApplicationId,
                x.ProductCreatedOn,
                ApprovalId = ProductCommandHelper.GetApprovalId(x.CommandSnapshot)
            })
            .Where(x => x.ApprovalId.HasValue)
            .Select(x => new ProductNotAppliedToApprovalDto
            {
                ProductId = x.ProductId,
                ApprovalId = x.ApprovalId.Value,
                ApplicationId = x.ApplicationId,
                ProductCreatedOn = x.ProductCreatedOn
            })
            .OrderByDescending(x => x.ProductCreatedOn)
            .ToArray();

        return new ProductsNotAppliedToApprovalsResponse
        {
            Products = data
        };
    }

    protected override Result<ProductsNotAppliedToApprovalsResponse> ErrorHandler(Exception e)
        => Failure<ProductsNotAppliedToApprovalsResponse>(e);
}
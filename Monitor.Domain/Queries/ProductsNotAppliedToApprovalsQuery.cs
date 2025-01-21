using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.App;
using Monitor.Data.Prd;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;
using Monitor.Domain.Responses.Dto;
using Newtonsoft.Json;

namespace Monitor.Domain.Queries;

public class ProductsNotAppliedToApprovalsQuery(HandlerContext context)
    : QueryHandler<ProductsNotAppliedToApprovalsRequest, Result<ProductsNotAppliedToApprovalsResponse>>(context)
{
    protected override async Task<Result<ProductsNotAppliedToApprovalsResponse>> Invoke(
        ProductsNotAppliedToApprovalsRequest request, CancellationToken token)
    {
        var applications = Query<Application>();
        var approvals = Query<ApplicationApproval>();
        var products = Query<Product>();
        var operationLogs = Query<OperationLog>();

        var query =
            from product in products.Where(x => x.CreatedOn >= request.StartDate && x.CreatedOn <= request.EndDate)
            join app in applications on product.Uid equals app.Uid
            join approval in approvals on app.Id equals approval.ApplicationId into apprvs
            where apprvs.All(x => !x.ProductId.HasValue)
            join log in operationLogs on product.Id equals log.ProductId into logs
            from log in logs.DefaultIfEmpty()
            select new
            {
                ProductId = product.Id,
                product.CreatedOn,
                ApplicationId = app.Id,
                Log = log
            };

        var notAppliedProducts = await query
            .GroupBy(x => x.ProductId)
            .Select(grp =>
                grp.OrderBy(x => x.Log.OperationDate)
                    .Select(x => new
                    {
                        x.ProductId,
                        x.ApplicationId,
                        x.CreatedOn,
                        x.Log.CommandSnapshot,
                    }).FirstOrDefault())
            .ToListAsync(token);

        var now = DateTime.Now;
        var result = notAppliedProducts.Select(x =>
            {
                var approvalId = GetApprovalId(x.CommandSnapshot);

                if (!approvalId.HasValue)
                    return null;

                return new NotAppliedProductDto
                {
                    ApplicationId = x.ApplicationId,
                    ProductId = x.ProductId,
                    ApprovalId = approvalId.Value,
                    WillBeProcessByJob = x.CreatedOn >= now.AddDays(-1).Date && x.CreatedOn < now
                };
            })
            .Where(x => x != null)
            .ToList();

        return new ProductsNotAppliedToApprovalsResponse
        {
            NotAppliedProducts = result
        };
    }

    private static int? GetApprovalId(string snapshot)
    {
        if (string.IsNullOrEmpty(snapshot))
            return null;

        var dto = JsonConvert.DeserializeObject<TemporarySnapshot>(snapshot);

        return dto?.ApprovalId;
    }

    internal class TemporarySnapshot
    {
        public int? ApprovalId { get; set; }
    }

    protected override Result<ProductsNotAppliedToApprovalsResponse> ErrorHandler(Exception e)
        => Failure<ProductsNotAppliedToApprovalsResponse>(e);
}
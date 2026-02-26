using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.App;
using Monitor.Data.CR;
using Monitor.Data.Prd;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Responses.Pdn;
using Monitor.Domain.Responses.Pdn.Dto;

namespace Monitor.Domain.Queries.Pdn;

public class ProductsAppliedToApprovalsWithoutPdnQuery(HandlerContext context)
    : QueryHandler<ProductsAppliedToApprovalsWithoutPdnRequest, Result<ProductsAppliedToApprovalsWithoutPdnResponse>>(
        context)
{
    protected override async Task<Result<ProductsAppliedToApprovalsWithoutPdnResponse>> Invoke(
        ProductsAppliedToApprovalsWithoutPdnRequest request, CancellationToken token)
    {
        var products = Query<Product>();
        var applications = Query<Application>();
        var pdnRequests = Query<PdnInfoRequest>();
        var pdnInfo = Query<PdnInfo>();

        var queryResult = await (
                from prd in products
                join app in applications on prd.Uid equals app.Uid
                join pdnRequest in pdnRequests on prd.Id equals pdnRequest.ProductId into requests
                from pdnRequest in requests.DefaultIfEmpty()
                join pdn in pdnInfo on pdnRequest.Id equals pdn.RequestId into pdnInfos
                from pdn in pdnInfos.DefaultIfEmpty()
                where prd.CreatedOn >= request.StartDate && prd.CreatedOn < request.EndDate
                                                         // заявка с одобрением обязательна.
                                                         // если не было одобрения, и нет запроса ПДН, то это обработает другая джоба
                                                         && app.ApplicationApprovals.Any(x => x.ProductId.HasValue)
                select new
                {
                    ProductId = prd.Id,
                    prd.ClientId,
                    ApprovalId = app.ApplicationApprovals.FirstOrDefault(x => x.ProductId.HasValue).Id,
                    IsActual = pdnRequest != null && pdnRequest.IsActual,
                    ApplicationId = app.Id,
                    PdnRequestId = pdnRequest == null ? default(int?) : pdnRequest.Id,
                    ProductCreatedOn = prd.CreatedOn,
                    HasPdn = pdn != null
                })
            .ToArrayAsync(token);

        var data = queryResult
            .GroupBy(x => x.ProductId)
            .Select(x => new
            {
                Data = x.Select(y => y).First(),
                HasActualPdn = x.Any(y => y.HasPdn && y.IsActual)
            })
            .Where(x => !x.HasActualPdn)
            .Select(x => new ProductAppliedToApprovalWithoutPdnDto
            {
                ProductId = x.Data.ProductId,
                ApplicationId = x.Data.ApplicationId,
                PdnRequestId = x.Data.PdnRequestId,
                ProductCreatedOn = x.Data.ProductCreatedOn
            })
            .OrderByDescending(x => x.ProductCreatedOn)
            .ToArray();


        return new ProductsAppliedToApprovalsWithoutPdnResponse { Products = data };
    }

    protected override Result<ProductsAppliedToApprovalsWithoutPdnResponse> ErrorHandler(Exception e)
        => Failure<ProductsAppliedToApprovalsWithoutPdnResponse>(e);
}
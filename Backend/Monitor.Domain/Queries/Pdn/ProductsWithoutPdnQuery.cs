using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.CR;
using Monitor.Data.Prd;
using Monitor.Domain.Requests.Pdn;
using Monitor.Domain.Responses.Pdn;

namespace Monitor.Domain.Queries.Pdn;

public class ProductsWithoutPdnQuery(HandlerContext context)
    : QueryHandler<ProductsWithoutPdnRequest, Result<ProductsWithoutPdnResponse>>(context)
{
    protected override async Task<Result<ProductsWithoutPdnResponse>> Invoke(ProductsWithoutPdnRequest request,
        CancellationToken token)
    {
        var products = Query<Product>();
        var pdnRequests = Query<PdnInfoRequest>();
        var pdnInfo = Query<PdnInfo>();

        var query =
            from prd in products
            join pdnRequest in pdnRequests on prd.Id equals pdnRequest.ProductId into requests
            from pdnRequest in requests.DefaultIfEmpty()
            join pdn in pdnInfo on pdnRequest.Id equals pdn.RequestId into pdnInfos
            from pdn in pdnInfos.DefaultIfEmpty()
            where prd.CreatedOn >= request.StartDate && prd.CreatedOn < request.EndDate
            orderby prd.CreatedOn descending 
            select prd.Id;

        var productIds = await query.ToArrayAsync(token);

        return new ProductsWithoutPdnResponse
        {
            ProductIds = productIds
        };
    }

    protected override Result<ProductsWithoutPdnResponse> ErrorHandler(Exception e)
        => Failure<ProductsWithoutPdnResponse>(e);
}
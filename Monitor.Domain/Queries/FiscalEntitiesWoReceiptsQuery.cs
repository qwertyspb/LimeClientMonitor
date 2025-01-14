using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.Ofr;
using Monitor.Data.Pmt;
using Monitor.Data.Rcp;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Queries;

public class FiscalEntitiesWoReceiptsQuery(HandlerContext context)
    : QueryHandler<FiscalEntitiesWoReceiptsRequest, Result<FiscalEntitiesWoReceiptsResponse>>(context)
{
    protected override async Task<Result<FiscalEntitiesWoReceiptsResponse>> Invoke(FiscalEntitiesWoReceiptsRequest request,
        CancellationToken token)
    {
        var receipts = Query<Receipt>();
        var payments = Query<Payment>();
        var products = Query<AdditionalProduct>();

        var q = await receipts.OrderByDescending(x => x.Id).Select(x => x.FiscalEntityId).FirstOrDefaultAsync(token);

        return new FiscalEntitiesWoReceiptsResponse
        {
            Id = q
        };
    }

    protected override Result<FiscalEntitiesWoReceiptsResponse> ErrorHandler(Exception e)
        => Failure<FiscalEntitiesWoReceiptsResponse>(e);
}
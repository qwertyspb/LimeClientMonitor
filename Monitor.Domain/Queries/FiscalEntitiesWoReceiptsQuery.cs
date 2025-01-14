using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums;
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
    protected override async Task<Result<FiscalEntitiesWoReceiptsResponse>> Invoke(
        FiscalEntitiesWoReceiptsRequest request,
        CancellationToken token)
    {
        var receipts = Query<Receipt>();
        var payments = Query<Payment>();
        var products = Query<AdditionalProduct>();

        var excludedStatuses = new[] { ReceiptStatus.Created, ReceiptStatus.Success };

        var query =
            from p in payments
            join r in receipts.Where(x => x.FiscalEntityType == (int)FiscalEntityType.Payment)
                on p.Id equals r.FiscalEntityId into receiptsGroup

            // нет чеков или чеки в неисключенных статусах
            where !receiptsGroup.Any() || receiptsGroup.All(r => !excludedStatuses.Contains((ReceiptStatus)r.Status))
            select p.Id;

        var paymentIds = await query.ToListAsync(token);

        return new FiscalEntitiesWoReceiptsResponse
        {
            PaymentIds = paymentIds
        };
    }

    protected override Result<FiscalEntitiesWoReceiptsResponse> ErrorHandler(Exception e)
        => Failure<FiscalEntitiesWoReceiptsResponse>(e);
}
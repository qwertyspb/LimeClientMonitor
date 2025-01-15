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
        var insurances = Query<InsurancePolicy>();
        var products = Query<AdditionalProduct>();

        var standardStatuses = new[]
        {
            ReceiptStatus.Created,
            ReceiptStatus.Processed, 
            ReceiptStatus.Success
        };

        var paymentsWithReceiptsIds = receipts
            .Where(r =>
                r.FiscalEntityType == (int)FiscalEntityType.Payment &&
                standardStatuses.Contains((ReceiptStatus)r.Status))
            .Select(r => r.FiscalEntityId)
            .Distinct();

        var noReceiptPaymentIds = await payments
            .Where(x => x.PaymentStatus == (int)PaymentStatus.Success)
            .Select(x => x.Id)
            .Except(paymentsWithReceiptsIds)
            .ToListAsync(token);

        var productsWithReceiptsIds = receipts
            .Where(r =>
                r.FiscalEntityType == (int)FiscalEntityType.Product &&
                standardStatuses.Contains((ReceiptStatus)r.Status))
            .Select(r => r.FiscalEntityId)
            .Distinct();

        var noReceiptProductIds = await
            (from p in products
                join i in insurances on p.Id equals i.Id
                where i.Status == (int)InsurancePolicyStatusType.Given &&
                      i.DirectSale &&
                      p.PaymentSource == (int)AdditionalProductPaymentSource.BorrowedFund
                select i.Id)
            .Except(productsWithReceiptsIds)
            .ToListAsync(token);

        return new FiscalEntitiesWoReceiptsResponse
        {
            PaymentIds = noReceiptPaymentIds,
            ProductIds = noReceiptProductIds
        };
    }

    protected override Result<FiscalEntitiesWoReceiptsResponse> ErrorHandler(Exception e)
        => Failure<FiscalEntitiesWoReceiptsResponse>(e);
}
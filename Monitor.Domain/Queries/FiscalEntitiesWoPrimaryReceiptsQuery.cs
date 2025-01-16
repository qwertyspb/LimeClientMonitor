using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums;
using Monitor.Core;
using Monitor.Data.Ofr;
using Monitor.Data.Pmt;
using Monitor.Data.Rcp;
using Monitor.Domain.Helpers;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Queries;

/// <summary>
/// Запрос фискализируемых сущностей,
/// для которых отсутствуют первичные чеки или первичные чеки коррекции
/// </summary>
public class FiscalEntitiesWoPrimaryReceiptsQuery(HandlerContext context)
    : QueryHandler<FiscalEntitiesWoPrimaryReceiptsRequest, Result<FiscalEntitiesWoPrimaryReceiptsResponse>>(context)
{
    protected override async Task<Result<FiscalEntitiesWoPrimaryReceiptsResponse>> Invoke(
        FiscalEntitiesWoPrimaryReceiptsRequest request,
        CancellationToken token)
    {
        var standardStatuses = new[]
        {
            ReceiptStatus.Created,
            ReceiptStatus.Processed,
            ReceiptStatus.Success
        };

        var receipts = Query<Receipt>()
            .Where(x => standardStatuses.Contains((ReceiptStatus)x.Status)
                        && (ReceiptHelper.PrimaryReceipts.Contains((ReceiptType)x.ReceiptType)
                            || ReceiptHelper.PrimaryCorrectionReceipts.Contains((ReceiptType)x.ReceiptType)));

        var payments = Query<Payment>();
        var paymentWays = Query<PaymentWay>();
        var routes = Query<Route>();

        var insurances = Query<InsurancePolicy>();
        var products = Query<AdditionalProduct>();

        var paymentsWithReceiptsIds = receipts
            .Where(r =>
                r.FiscalEntityType == (int)FiscalEntityType.Payment)
            .Select(r => r.FiscalEntityId)
            .Distinct();

        var noReceiptPaymentIds = await
            // платежи, у которых должны быть первичные чеки
            (from p in payments
                join pw in paymentWays on p.PaymentWayId equals pw.Id
                join r in routes on pw.RouteId equals r.Id

                where p.PaymentStatus == (int)PaymentStatus.Success
                      && !string.IsNullOrEmpty(p.ContractNumber) // не учитываем привязки карт
                      && r.Direction == (int)PaymentDirection.From // только входящие платежи
                      && p.CreatedOn >= request.StartDate
                      && p.CreatedOn <= request.EndDate
                select p.Id)
            // исключаем платежи, по которым чеки есть
            .Except(paymentsWithReceiptsIds)
            .ToListAsync(token);

        var productsWithReceiptsIds = receipts
            .Where(r =>
                r.FiscalEntityType == (int)FiscalEntityType.Product &&
                standardStatuses.Contains((ReceiptStatus)r.Status))
            .Select(r => r.FiscalEntityId)
            .Distinct();

        var noReceiptProductIds = await
            // только страховки с условием ниже фискализуются по продукту
            (from p in products
                join i in insurances on p.Id equals i.Id
                where i.Status == (int)InsurancePolicyStatusType.Given
                      && i.DirectSale
                      && p.PaymentSource == (int)AdditionalProductPaymentSource.BorrowedFund
                      && p.CreatedOn >= request.StartDate
                      && p.CreatedOn <= request.EndDate
             select i.Id)
            .Except(productsWithReceiptsIds)
            .ToListAsync(token);

        return new FiscalEntitiesWoPrimaryReceiptsResponse
        {
            PaymentIds = noReceiptPaymentIds,
            ProductIds = noReceiptProductIds
        };
    }

    protected override Result<FiscalEntitiesWoPrimaryReceiptsResponse> ErrorHandler(Exception e)
        => Failure<FiscalEntitiesWoPrimaryReceiptsResponse>(e);
}
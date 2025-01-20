using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums;
using Monitor.Core;
using Monitor.Data.Ofr;
using Monitor.Data.Pmt;
using Monitor.Data.Rcp;
using Monitor.Domain.Helpers;
using Monitor.Domain.Models.ReceiptError;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;
using Monitor.Domain.Responses.Dto;
using Newtonsoft.Json;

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

        var receiptLogs = Query<FiscalEventLog>();
        var receipts = Query<Receipt>()
            .Where(x => x.CreatedOn >= request.StartDate);

        var result = new FiscalEntitiesWoPrimaryReceiptsResponse();

        foreach (var type in new[] { FiscalEntityType.Payment, FiscalEntityType.Product })
        {
            // данные валидных первичных чеков определенного типа фиск. сущности
            var validReceiptEntityIds = receipts
                .Where(x => x.FiscalEntityType == (int)type
                            && standardStatuses.Contains((ReceiptStatus)x.Status)
                            && (ReceiptHelper.PrimaryReceipts.Contains((ReceiptType)x.ReceiptType)
                                || ReceiptHelper.PrimaryCorrectionReceipts.Contains((ReceiptType)x.ReceiptType)))
                .Select(x => x.FiscalEntityId);

            // получить сущности, по которым должны быть первичные чеки
            var mustHavePrimaryReceiptsIdsQuery = type switch
            {
                FiscalEntityType.Payment => GetMustHaveReceiptPaymentIds(request),
                FiscalEntityType.Product => GetMustHaveReceiptProductIds(request),
                _ => throw new ArgumentOutOfRangeException()
            };

            var noReceiptEntityIds = await mustHavePrimaryReceiptsIdsQuery
                // исключаем сущности, по которым чеки есть
                .Except(validReceiptEntityIds)
                .Distinct()
                .ToArrayAsync(token);

            // данные о попытке формирования чеков для сущностей, для которых отсутствуют первичные чеки
            var noReceiptEntities = await
                (from log in receiptLogs
                    join receipt in receipts on log.ExternalUid equals receipt.ExternalUid into rcps
                    from receipt in rcps.DefaultIfEmpty()
                    where noReceiptEntityIds.Contains(log.FiscalEntityId)
                    select new
                    {
                        log.FiscalEntityId,
                        log.CreatedOn,
                        log.Reason,
                        ErrorSnapshot = receipt == null ? string.Empty : receipt.ErrorSnapshot
                    })
                .ToListAsync(token);

            // берем самый новый лог или самый новый снапшот с ошибкой
            var data = noReceiptEntities
                .GroupBy(x => x.FiscalEntityId)
                .Select(grp => grp.MaxBy(x => x.CreatedOn))
                .Select(x => new FiscalEntityWoReceiptDto
                {
                    Id = x.FiscalEntityId,
                    Reason = !string.IsNullOrEmpty(x.ErrorSnapshot) ? GetError(x.ErrorSnapshot) : x.Reason
                }).ToList();

            switch (type)
            {
                case FiscalEntityType.Payment:
                    result.Payments = data;
                    break;

                case FiscalEntityType.Product:
                    result.Products = data;
                    break;

                default:
                    throw new ArgumentOutOfRangeException();
            }
        }

        return result;
    }

    private IQueryable<int> GetMustHaveReceiptPaymentIds(FiscalEntitiesWoPrimaryReceiptsRequest request)
    {
        var payments = Query<Payment>();
        var paymentWays = Query<PaymentWay>();
        var routes = Query<Route>();

        return from p in payments
               join pw in paymentWays on p.PaymentWayId equals pw.Id
               join r in routes on pw.RouteId equals r.Id

               where (p.PaymentStatus == (int)PaymentStatus.Success || p.PaymentStatus == (int)PaymentStatus.Accounted)
                     && r.Direction == (int)PaymentDirection.From // только входящие платежи
                     && !string.IsNullOrEmpty(p.ContractNumber) // не учитываем привязки карт
                     && p.CreatedOn >= request.StartDate
                     && p.CreatedOn <= request.EndDate
               select p.Id;
    }

    private IQueryable<int> GetMustHaveReceiptProductIds(FiscalEntitiesWoPrimaryReceiptsRequest request)
    {
        var insurances = Query<InsurancePolicy>();
        var products = Query<AdditionalProduct>();

        // страховка только со следующим условием фискализируется по продукту, а не по платежу
        return from p in products
               join i in insurances on p.Id equals i.Id
               where i.Status == (int)InsurancePolicyStatusType.Given
                     && i.DirectSale
                     && p.PaymentSource == (int)AdditionalProductPaymentSource.BorrowedFund
                     && p.CreatedOn >= request.StartDate
                     && p.CreatedOn <= request.EndDate
               select i.Id;
    }

    private static string GetError(string errorSnapshot)
    {
        if (string.IsNullOrEmpty(errorSnapshot))
            throw new ArgumentNullException(nameof(errorSnapshot));

        ReceiptErrorResponse error = null;
        try
        {
            error = JsonConvert.DeserializeObject<ReceiptErrorResponse>(errorSnapshot);
        }
        catch { /*ignored*/ }

        return error?.Error?.Text ?? "Не удалось десериализовать ответ от провайдера";
    }

    protected override Result<FiscalEntitiesWoPrimaryReceiptsResponse> ErrorHandler(Exception e)
        => Failure<FiscalEntitiesWoPrimaryReceiptsResponse>(e);
}
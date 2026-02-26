using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums.Pmt;
using Monitor.Core;
using Monitor.Data.Pmt;
using Monitor.Domain.Extensions;
using Monitor.Domain.Helpers;
using Monitor.Domain.Requests.Payments;
using Monitor.Domain.Responses.Payments;

namespace Monitor.Domain.Queries.Payments;

public class DoubleSendPaymentsQuery(HandlerContext context)
    : QueryHandler<DoubleSendPaymentsRequest, Result<DoubleSendPaymentsResponse[]>>(context)
{
    protected override async Task<Result<DoubleSendPaymentsResponse[]>> Invoke(DoubleSendPaymentsRequest request,
        CancellationToken token)
    {
        var payments = Query<Payment>().Where(x =>
            x.PaymentType == (int)PaymentType.Credit &&
            PaymentHelper.SuccessfulStatuses.Contains((PaymentStatus)x.PaymentStatus));

        var duplicatedPaymentContractNumbersQuery =
            from payment in payments
            group payment by payment.ContractNumber
            into grp
            where grp.Count() > 1
                  && grp.Any(x =>
                      x.ProcessedOn >= request.StartDate &&
                      x.ProcessedOn <= request.EndDate)
            select grp.Key;

        var query =
            from duplicate in duplicatedPaymentContractNumbersQuery
            join payment in payments on duplicate equals payment.ContractNumber
            join pw in Query<PaymentWay>() on payment.PaymentWayId equals pw.Id
            join r in Query<Route>() on pw.RouteId equals r.Id
            select new
            {
                PaymentId = payment.Id,
                payment.ContractNumber,
                payment.ProcessedOn,
                payment.CounterpartyType,
                r.Way
            };

        var result = (await query.ToArrayAsync(token))
            .OrderByDescending(x => x.ProcessedOn)
            .GroupBy(x => x.ContractNumber)
            .Select(grp => new DoubleSendPaymentsResponse
            {
                ContractNumber = grp.Key,
                Payments = grp.OrderBy(x => x.PaymentId)
                    .Select(x =>
                        new DoubleSendPaymentDto
                        {
                            PaymentId = x.PaymentId,
                            CounterpartyType = x.CounterpartyType.ToType<CounterpartyType>(),
                            PaymentWayType = x.Way.ToType<PaymentWayType>(),
                            ProcessedOn = x.ProcessedOn
                        }).ToArray()
            }).ToArray();

        return result;
    }

    protected override Result<DoubleSendPaymentsResponse[]> ErrorHandler(Exception e)
        => Failure<DoubleSendPaymentsResponse[]>(e);
}
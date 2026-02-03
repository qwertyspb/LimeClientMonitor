using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums.Pmt;
using Monitor.Core;
using Monitor.Data.Pmt;
using Monitor.Domain.Extensions;
using Monitor.Domain.Helpers;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;
using Monitor.Domain.Responses.Dto;

namespace Monitor.Domain.Queries;

public class DoubleSendPaymentsQuery(HandlerContext context)
    : QueryHandler<DoubleSendPaymentsRequest, Result<DoubleSendPaymentsResponse[]>>(context)
{
    protected override async Task<Result<DoubleSendPaymentsResponse[]>> Invoke(DoubleSendPaymentsRequest request,
        CancellationToken token)
    {
        var query =
            from payment in Query<Payment>()
            join pw in Query<PaymentWay>() on payment.PaymentWayId equals pw.Id
            join r in Query<Route>() on pw.RouteId equals r.Id
            where payment.PaymentType == (int)PaymentType.Credit &&
                  PaymentHelper.SuccessfulStatuses.Contains((PaymentStatus)payment.PaymentStatus)
            select new
            {
                PaymentId = payment.Id,
                payment.ContractNumber,
                payment.ProcessedOn,
                payment.CounterpartyType,
                r.Way
            };

        var result = (await query.ToArrayAsync(token))
            .GroupBy(x => x.ContractNumber)
            .Where(grp =>
                grp.Count() > 1 && grp.Any(x => x.ProcessedOn >= request.StartDate && x.ProcessedOn <= request.EndDate))
            .Select(grp => new DoubleSendPaymentsResponse
            {
                ContractNumber = grp.Key,
                Payments = grp.Select(x => new DoubleSendPaymentDto
                {
                    PaymentId = x.PaymentId,
                    CounterpartyType = x.CounterpartyType.ToType<CounterpartyType>(),
                    PaymentWayType = x.Way.ToType<PaymentWayType>(),
                    ProcessedOn = x.ProcessedOn
                }).ToArray()
            })
            .ToArray();

        return result;
    }

    protected override Result<DoubleSendPaymentsResponse[]> ErrorHandler(Exception e)
        => Failure<DoubleSendPaymentsResponse[]>(e);
}
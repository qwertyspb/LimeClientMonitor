using Microsoft.EntityFrameworkCore;
using Monitor.Common.Enums.Pmt;
using Monitor.Core;
using Monitor.Data.Pmt;
using Monitor.Domain.Helpers;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Queries;

public class DoubleSendPaymentsQuery(HandlerContext context)
    : QueryHandler<DoubleSendPaymentsRequest, Result<DoubleSendPaymentsResponse[]>>(context)
{
    protected override async Task<Result<DoubleSendPaymentsResponse[]>> Invoke(DoubleSendPaymentsRequest request,
        CancellationToken token)
        => await Query<Payment>()
            .Where(x => x.PaymentType == (int)PaymentType.Credit
                        && PaymentHelper.SuccessfulStatuses.Contains(
                            (PaymentStatus)x.PaymentStatus))
            .Select(x => new
            {
                PaymentId = x.Id,
                x.ContractNumber,
                x.CreatedOn
            })
            .GroupBy(x => x.ContractNumber)
            .Where(grp => grp.Count() > 1
                          && grp.Any(x => x.CreatedOn >= request.StartDate && x.CreatedOn <= request.EndDate))
            .Select(grp => new DoubleSendPaymentsResponse
            {
                ContractNumber = grp.Key,
                PaymentIds = grp.Select(x => x.PaymentId).ToArray()
            })
            .ToArrayAsync(token);

    protected override Result<DoubleSendPaymentsResponse[]> ErrorHandler(Exception e)
        => Failure<DoubleSendPaymentsResponse[]>(e);
}
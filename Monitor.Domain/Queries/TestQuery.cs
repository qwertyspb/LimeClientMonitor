using Microsoft.EntityFrameworkCore;
using Monitor.Core;
using Monitor.Data.Prd;
using Monitor.Domain.Requests;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Queries;

public class TestQuery(HandlerContext context) : QueryHandler<TestRequest, Result<TestResponse>>(context)
{
    protected override async Task<Result<TestResponse>> Invoke(TestRequest request, CancellationToken token)
    {
        var product = await Query<Product>()
            .Where(x => x.Id == request.Id)
            .Select(x => new { x.ContractNumber })
            .SingleOrDefaultAsync(token);

        if (product is null)
            return Result.Success<TestResponse>(null);

        return new TestResponse
        {
            ContractNumber = product.ContractNumber
        };
    }

    protected override Result<TestResponse> ErrorHandler(Exception e)
        => Failure<TestResponse>(e);
}
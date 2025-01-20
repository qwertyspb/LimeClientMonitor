using Monitor.Core;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Requests;

public class TestRequest(string project) : DataRequestBase<Result<TestResponse>>(project)
{
    public int Id { get; set; }
}
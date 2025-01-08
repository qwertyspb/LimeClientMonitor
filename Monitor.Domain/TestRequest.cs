using Monitor.Core;

namespace Monitor.Domain;

public class TestRequest(string project) : DataRequestBase<Result<TestResponse>>(project)
{
    public int Id { get; set; }
}
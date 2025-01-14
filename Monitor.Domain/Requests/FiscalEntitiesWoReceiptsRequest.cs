using Monitor.Core;
using Monitor.Domain.Responses;

namespace Monitor.Domain.Requests;

public class FiscalEntitiesWoReceiptsRequest(string project) : DataRequestBase<Result<FiscalEntitiesWoReceiptsResponse>>(project);
using Newtonsoft.Json;

namespace Monitor.Domain.Helpers;

public static class ProductCommandHelper
{
    public static int? GetApprovalId(string snapshot)
    {
        if (string.IsNullOrEmpty(snapshot))
            return null;

        var dto = JsonConvert.DeserializeObject<SnapshotTemporaryDto>(snapshot);

        return dto?.ApprovalId;
    }

    internal class SnapshotTemporaryDto
    {
        public int? ApprovalId { get; set; }
    }
}
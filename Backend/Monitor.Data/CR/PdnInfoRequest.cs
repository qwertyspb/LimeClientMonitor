using System;
using System.Collections.Generic;

namespace Monitor.Data.CR;

public partial class PdnInfoRequest
{
    public int Id { get; set; }

    public int ProductId { get; set; }

    public int ClientId { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public byte[] Timestamp { get; set; }

    public int? ApprovalId { get; set; }

    public bool IsActual { get; set; }
}

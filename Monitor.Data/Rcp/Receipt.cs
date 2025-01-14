using Monitor.Common.Enums;

namespace Monitor.Data.Rcp;

public class Receipt
{
    public int Id { get; set; }

    public Guid ExternalUid { get; set; }

    public int FiscalEntityId { get; set; }

    public int OrganizationId { get; set; }

    public DateTime FiscalDate { get; set; }

    public int ReceiptType { get; set; }

    public int Status { get; set; }

    public string ReceiptSnapshot { get; set; } = null!;

    public decimal Sum { get; set; }

    public int Provider { get; set; }

    public int Operator { get; set; }

    public int? ParentId { get; set; }

    public DateTime? ResultedOn { get; set; }

    public string? ResultSnapshot { get; set; }

    public string? FnNumber { get; set; }

    public long FiscalDocumentAttribute { get; set; }

    public long FiscalReceiptNumber { get; set; }

    public string? ErrorSnapshot { get; set; }

    public byte[] Timestamp { get; set; } = null!;

    public DateTime CreatedOn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public long FiscalDocumentNumber { get; set; }

    public string? ReceiptUrl { get; set; }

    public int FiscalEntityType { get; set; }
}

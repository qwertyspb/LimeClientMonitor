namespace Monitor.Data.Ofr;

public class AdditionalProduct
{
    public int Id { get; set; }

    public byte[]? Timestamp { get; set; }

    public DateTime CreatedOn { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public Guid CreatedBy { get; set; }

    public int ClientId { get; set; }

    public string ContractNumber { get; set; } = null!;

    public int PurchaseSource { get; set; }

    public string? RelatedProductUid { get; set; }

    public int PaymentSource { get; set; }
}

namespace Monitor.Data.Ofr;

public class InsurancePolicy
{
    public int Id { get; set; }

    public decimal Amount { get; set; }

    public int Period { get; set; }

    public decimal CostCoefficient { get; set; }

    public decimal TermCostCoefficient { get; set; }

    public bool DirectSale { get; set; }

    public int Status { get; set; }

    public decimal InsuranceSum { get; set; }

    public decimal? Premium { get; set; }

    public int? CanceledBy { get; set; }

    public DateTime? ExpiryDate { get; set; }

    public DateTime? ExpiryPaymentDate { get; set; }

    public string? OrganizationCode { get; set; }

    public DateTime? StartedOn { get; set; }

    public string? AgentCode { get; set; }
}

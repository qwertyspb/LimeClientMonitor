namespace Monitor.Domain.Responses.Pdn;

public class ProductsWithoutPdnResponse
{
    public int Count { get; set; }
    public int[] ProductIds { get; set; }
}
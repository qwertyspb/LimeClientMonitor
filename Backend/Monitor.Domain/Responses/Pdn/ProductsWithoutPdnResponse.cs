namespace Monitor.Domain.Responses.Pdn;

public class ProductsWithoutPdnResponse
{
    public int Count => ProductIds.Length;
    public int[] ProductIds { get; set; } = [];
}
using Newtonsoft.Json;

namespace Monitor.Domain.Models.ReceiptError;

public class ReceiptErrorResponse
{
    [JsonProperty("error")]
    public ReceiptError Error { get; set; }
}
using Newtonsoft.Json;

namespace Monitor.Domain.Models.ReceiptError;

public class ReceiptError
{
    [JsonProperty("text")]
    public string Text { get; set; }
}
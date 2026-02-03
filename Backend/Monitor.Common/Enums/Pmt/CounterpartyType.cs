namespace Monitor.Common.Enums.Pmt;

/// <summary>
/// Инициатор платежа
/// </summary>

[Flags]
public enum CounterpartyType
{
    /// <summary>
    /// Не определено
    /// </summary>
    Undefined = 0,

    /// <summary>
    /// Клиент
    /// </summary>
    Client = 1,

    /// <summary>
    /// Пристав
    /// </summary>
    Bailiff = 2,

    /// <summary>
    /// МФО
    /// </summary>
    Mfo = 4
}
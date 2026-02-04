namespace Monitor.Common.Enums.Pmt;

public enum PaymentWayType
{
    /// <summary>
    /// Не определён
    /// </summary>
    Undefined = 0,

    /// <summary>
    /// Карта
    /// </summary>
    Card = 1,

    /// <summary>
    /// Банковский счет
    /// </summary>
    Bank = 2,

    /// <summary>
    /// Яндекс.Деньги
    /// </summary>
    Yandex = 3,

    /// <summary>
    /// Qiwi-кошелек
    /// </summary>
    Qiwi = 4,

    /// <summary>
    /// Contact
    /// </summary>
    Contact = 5,

    /// <summary>
    /// Cyberplat
    /// </summary>
    Cyberplat = 6,

    /// <summary>
    /// SberbankOnline
    /// </summary>
    SberbankOnline = 7,

    /// <summary>
    /// СБП (система быстрых платежей)
    /// </summary>
    Sbp = 8
}
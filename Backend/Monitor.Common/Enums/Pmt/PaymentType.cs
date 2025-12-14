using System.ComponentModel;

namespace Monitor.Common.Enums.Pmt;

public enum PaymentType
{
    Undefined = 0,

    /// <summary>
    /// Погашение займа с непривязанной карты (без токена)
    /// </summary>
    Purchase = 1,

    /// <summary>
    /// Регистрация банковской карты (получение токена)
    /// </summary>
    PurchaseOnHoldRecurring = 2,

    /// <summary>
    /// Погашение займа клиентом с привязанной карты (с токеном), Яндекс.Денег, Qiwi, Cyberplat и через банковский счет
    /// </summary>
    FundsAccess = 3,

    /// <summary>
    /// Перечисление денежных средств клиенту (любым путем)
    /// </summary>
    Credit = 4,

    /// <summary>
    /// Перевод денег клиенту (любым способом)
    /// </summary>
    MoneyTransfer = 5,

    /// <summary>
    /// Возврат переплаты клиенту
    /// </summary>
    OverpayReturn = 6,

    /// <summary>
    /// Отмена возврата переплаты клиенту
    /// </summary>
    OverpayReturnCancellation = 7,

    /// <summary>
    /// Отмена выдачи займа клиенту
    /// </summary>
    CreditCancellation = 8,

    /// <summary>
    /// Покупка страхового полиса с непривязанной карты (без токена)
    /// </summary>
    InsurancePurchase = 9,

    /// <summary>
    /// Покупка страхового полиса с привязанной карты (с токеном)
    /// </summary>
    InsurancePurchaseRecurring = 10,

    /// <summary>
    /// Покупка кредитного рейтинга с привязанной карты (с токеном)
    /// </summary>
    CreditRatingPurchaseRecurring = 11,

    /// <summary>
    /// Возврат стоимости страхового продукта
    /// </summary>
    InsuranceReturn = 12,

    /// <summary>
    /// Возврат стоимости юридической помощи
    /// </summary>
    LegalServiceReturn = 13,

    /// <summary>
    /// Покупка юридической помощи с привязанной карты (с токеном)
    /// </summary>
    LegalServicePurchaseRecurring = 14
}
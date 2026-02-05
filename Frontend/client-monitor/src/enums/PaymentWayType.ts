export enum PaymentWayType {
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
  ///
  /// </summary>
  Cyberplat = 6,

  /// <summary>
  /// SberbankOnline
  /// </summary>
  SberbankOnline = 7,

  /// <summary>
  /// СБП (система быстрых платежей)
  /// </summary>
  Sbp = 8,
}

export function getPaymentWayTypeLabel(type: PaymentWayType) {
  switch (type) {
    case PaymentWayType.Undefined:
      return "Не определено";
    case PaymentWayType.Card:
      return "Карта";
    case PaymentWayType.Bank:
      return "Банковский счёт";
    case PaymentWayType.Yandex:
      return "Яндекс.Деньги";
    case PaymentWayType.Qiwi:
      return "Qiwi-кошелек";
    case PaymentWayType.Contact:
      return "Contact";
    case PaymentWayType.Cyberplat:
      return "Cyberplat";
    case PaymentWayType.SberbankOnline:
      return "SberbankOnline";
    case PaymentWayType.Sbp:
      return "СБП";
  }
}

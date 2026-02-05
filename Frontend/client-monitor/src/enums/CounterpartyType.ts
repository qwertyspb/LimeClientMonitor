export enum CounterpartyType {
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
  Mfo = 4,
}

export function getCounterpartyTypeLabel(type: CounterpartyType) {
  switch (type) {
    case CounterpartyType.Undefined:
      return "Не определено";
    case CounterpartyType.Client:
      return "Клиент";
    case CounterpartyType.Bailiff:
      return "Пристав";
    case CounterpartyType.Mfo:
      return "МФО";
  }
}

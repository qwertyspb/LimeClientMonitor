namespace Monitor.Common.Enums.Rcp;

/// <summary>
/// Типы чеков и ошибок
/// [0..99] - ошибки регистрации, используется в PaymentEventLog
/// [100..999] - чеки прихода
/// </summary>
public enum ReceiptType
{
    /// <summary>
    /// Не определен
    /// </summary>
    Undefined = 0,

    /// <summary>
    /// Не подходит ни под одно условие фискализации
    /// </summary>
    NoCondition = 1,

    /// <summary>
    /// Не подходит ни под одно условие фискализации
    /// </summary>
    NotValid = 2,

    /// <summary>
    /// Чек уже зарегистрирован
    /// </summary>
    Existed = 3,

    /// <summary>
    /// Ошибка коррекции
    /// </summary>
    CorrectionError = 4,


    /// <summary>
    /// Чек прихода первичный по не интегрированному каналу
    /// </summary>
    SellPrimaryRepaymentNotIntegrated = 101,

    /// <summary>
    /// Чек прихода первичный по интегрированному каналу
    /// </summary>
    SellPrimaryRepaymentIntegrated = 102,

    /// <summary>
    /// Чек прихода первичный за коммисию. Оплата МФК
    /// </summary>
    SellPrimaryCommissionMfс = 201,

    /// <summary>
    /// Чек прихода первичный за коммисию. Оплата Лицензиару
    /// </summary>
    SellPrimaryCommissionLic = 202,

    /// <summary>
    /// Чек прихода первичный за страховку. Страховой агент не МФК
    /// </summary>
    SellPrimaryInsuranceSide = 301,

    /// <summary>
    /// Чек прихода первичный за страховку. Страховой агент МФК
    /// </summary>
    SellPrimaryInsuranceOur = 302,

    /// <summary>
    /// Чек прихода за кредитный рейтинг по интегрированному каналу.
    /// </summary>
    SellCreditRatingIntegrated = 401,

    /// <summary>
    /// Чек прихода первичный за покупку услуги коллективного страхования. Оплата МФК
    /// </summary>
    SellPrimaryCollectiveInsurance = 501,

    /// <summary>
    /// Чек прихода первичный за покупку услуги коллективного страхования за собственные средства. Оплата МФК
    /// </summary>
    SellPrimaryCollectiveInsuranceByOwnFund = 502,

    /// <summary>
    /// Чек прихода первичный за покупку услуги юридической помощи за собственные средства
    /// </summary>
    SellPrimaryLegalService = 601,


    /// <summary>
    /// Чек коррекции прихода первичный по не интегрированному каналу
    /// </summary>
    SellCorrectionPrimaryRepaymentNotIntegrated = 1101,

    /// <summary>
    /// Чек коррекции прихода первичный по интегрированному каналу
    /// </summary>
    SellCorrectionPrimaryRepaymentIntegrated = 1102,

    /// <summary>
    /// Чек коррекции прихода первичный за комиссию. Оплата МФК
    /// </summary>
    SellCorrectionPrimaryCommissionMfс = 1201,

    /// <summary>
    /// Чек коррекции прихода первичный за комиссию. Оплата Лицензиару
    /// </summary>
    SellCorrectionPrimaryCommissionLic = 1202,

    /// <summary>
    /// Чек коррекции прихода первичный за страховку. Страховой агент не МФК
    /// </summary>
    SellCorrectionPrimaryInsuranceSide = 1301,

    /// <summary>
    /// Чек коррекции прихода первичный за страховку. Страховой агент МФК
    /// </summary>
    SellCorrectionPrimaryInsuranceOur = 1302,

    /// <summary>
    /// Чек коррекции прихода за кредитный рейтинг по интегрированному каналу.
    /// </summary>
    SellCorrectionCreditRatingIntegrated = 1401,

    /// <summary>
    /// Чек коррекции прихода за покупку услуги коллективного страхования. Оплата МФК
    /// </summary>
    SellCorrectionCollectiveInsurance = 1501,

    /// <summary>
    /// Чек коррекции прихода за покупку услуги коллективного страхования за собственные средства. Оплата МФК
    /// </summary>
    SellCorrectionCollectiveInsuranceByOwnFund = 1502,

    /// <summary>
    /// Чек коррекции прихода за услуги юридической помощи за собственные средства
    /// </summary>
    SellCorrectionLegalService = 1601,


    /// <summary>
    /// Чек возврата прихода по не интегрированному каналу
    /// </summary>
    SellRefundRepaymentNotIntegrated = 8101,

    /// <summary>
    /// Чек возврата прихода по интегрированному каналу
    /// </summary>
    SellRefundRepaymentIntegrated = 8102,

    /// <summary>
    /// Чек возврата прихода за комиссию. Оплата МФК
    /// </summary>
    SellRefundCommissionMfс = 8201,

    /// <summary>
    /// Чек возврата прихода за комиссию. Оплата Лицензиару
    /// </summary>
    SellRefundCommissionLic = 8202,

    /// <summary>
    /// Чек возврата прихода за страховку. Страховой агент не МФК
    /// </summary>
    SellRefundInsuranceSide = 8301,

    /// <summary>
    /// Чек возврата прихода за страховку. Страховой агент МФК
    /// </summary>
    SellRefundInsuranceOur = 8302,

    /// <summary>
    /// Чек возврата прихода за кредитный рейтинг по интегрированному каналу.
    /// </summary>
    SelRefundCreditRatingIntegrated = 8401,

    /// <summary>
    /// Чек возврата прихода за услугу коллективного страхования. Оплата МФК.
    /// </summary>
    SellRefundCollectiveInsurance = 8501,

    /// <summary>
    /// Чек возврата прихода за услугу коллективного страхования за собственные средства. Оплата МФК
    /// </summary>
    SellRefundCollectiveInsuranceByOwnFund = 8502,

    /// <summary>
    /// Чек возврата прихода за услугу юридической помощи за собственные средства
    /// </summary>
    SellRefundLegalService = 8601,


    /// <summary>
    /// Чек коррекции расхода по не интегрированному каналу
    /// </summary>
    BuyCorrectionPrimaryRepaymentNotIntegrated = 11101,

    /// <summary>
    /// Чек коррекции расхода по интегрированному каналу
    /// </summary>
    BuyCorrectionPrimaryRepaymentIntegrated = 11102,

    /// <summary>
    /// Чек коррекции расхода за комиссию. Оплата МФК
    /// </summary>
    BuyCorrectionPrimaryCommissionMfс = 11201,

    /// <summary>
    /// Чек коррекции расхода за комиссию. Оплата Лицензиару
    /// </summary>
    BuyCorrectionPrimaryCommissionLic = 11202,

    /// <summary>
    /// Чек коррекции расхода за страховку. Страховой агент не МФК
    /// </summary>
    BuyCorrectionPrimaryInsuranceSide = 11301,

    /// <summary>
    /// Чек коррекции расхода за страховку. Страховой агент МФК
    /// </summary>
    BuyCorrectionPrimaryInsuranceOur = 11302,

    /// <summary>
    /// Чек коррекции расхода за кредитный рейтинг
    /// </summary>
    BuyCorrectionPrimaryCreditRatingIntegrated = 11401,

    /// <summary>
    /// Чек коррекции расхода за услугу коллективного страхования. Оплата МФК
    /// </summary>
    BuyCorrectionPrimaryCollectiveInsurance = 11501
}
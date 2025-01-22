using Monitor.Common.Enums.Rcp;

namespace Monitor.Domain.Helpers;

public static class ReceiptHelper
{
    public static readonly ReceiptType[] PrimaryReceipts =
    [
        ReceiptType.SellPrimaryRepaymentNotIntegrated,
        ReceiptType.SellPrimaryRepaymentIntegrated,
        ReceiptType.SellPrimaryCommissionMfс,
        ReceiptType.SellPrimaryCommissionLic,
        ReceiptType.SellPrimaryInsuranceSide,
        ReceiptType.SellPrimaryInsuranceOur,
        ReceiptType.SellCreditRatingIntegrated,
        ReceiptType.SellPrimaryCollectiveInsurance,
        ReceiptType.SellPrimaryCollectiveInsuranceByOwnFund,
        ReceiptType.SellPrimaryLegalService
    ];

    public static readonly ReceiptType[] PrimaryCorrectionReceipts =
    [
        ReceiptType.SellCorrectionPrimaryRepaymentNotIntegrated,
        ReceiptType.SellCorrectionPrimaryRepaymentIntegrated,
        ReceiptType.SellCorrectionPrimaryCommissionMfс,
        ReceiptType.SellCorrectionPrimaryCommissionLic,
        ReceiptType.SellCorrectionPrimaryInsuranceSide,
        ReceiptType.SellCorrectionPrimaryInsuranceOur,
        ReceiptType.SellCorrectionCreditRatingIntegrated,
        ReceiptType.SellCorrectionCollectiveInsurance,
        ReceiptType.SellCorrectionCollectiveInsuranceByOwnFund,
        ReceiptType.SellCorrectionLegalService
    ];
}
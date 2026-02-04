using System;
using System.Collections.Generic;

namespace Monitor.Data.CR;

public partial class PdnInfo
{
    public int Id { get; set; }

    public int ProjectId { get; set; }

    public int ClientId { get; set; }

    public byte[] KiNbkiGzip { get; set; }

    public string OuterLoanDataSnapshot { get; set; }

    public decimal? ClientBurdenAvgIncomeNbk { get; set; }

    public decimal? ClientBurdenAvgIncomeDb { get; set; }

    public decimal? ClientBurdenAvgPaymentNbk { get; set; }

    public string ClientBurdenVersion { get; set; }

    public int RequestId { get; set; }

    public byte[] Timestamp { get; set; }

    public int? ClientBurdenAvgIncomeSource { get; set; }

    public decimal? ClientBurdenAvgPaymentNewLoan { get; set; }

    public decimal? ClientBurdenFullClientIncome { get; set; }

    public decimal? ClientBurdenSumPayment { get; set; }

    public decimal? ClientBurdenUsedIncomeAmount { get; set; }

    public int? ChEquifaxId { get; set; }

    public int? ChNbkiId { get; set; }

    public decimal? ClientBurdenAvgPaymentEqu { get; set; }

    public int? ClientBurdenAvgPaymentSource { get; set; }

    public decimal? ClientBurdenClientIncomeEqu { get; set; }

    public decimal? Pdn { get; set; }

    public Guid CreatedBy { get; set; }

    public DateTime CreatedOn { get; set; }

    public Guid? ModifiedBy { get; set; }

    public DateTime? ModifiedOn { get; set; }

    public decimal? ClientBurdenClientIncome { get; set; }

    public decimal? ClientBurdenHeadHunterIncome { get; set; }

    public decimal? ClientBurdenAvgPaymentOw { get; set; }

    public int LoadCalculationFact { get; set; }

    public int? LoadRange { get; set; }

    public decimal? PdnExternal { get; set; }

    public decimal? PdnInternal { get; set; }

    public decimal? ClientBurdenHeadHunterWithExtraIncome { get; set; }

    public decimal? ClientBurdenMtsIncome { get; set; }

    public decimal? ClientBurdenScbModelIncome { get; set; }

    public decimal? ClientBurdenVkIncome { get; set; }

    public int? ClientBurdenIncomeInfoFromCb { get; set; }

    public int? ClientBurdenIncomeSourceFromCb { get; set; }

    public DateTime? PdnCalcDate { get; set; }

    public decimal? ClientBurdenKoIncome { get; set; }

    public int? ClientBurdenAvgPaymentFrontend { get; set; }
}

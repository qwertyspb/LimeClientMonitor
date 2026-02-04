using Microsoft.EntityFrameworkCore;
using Monitor.Data.App;
using Monitor.Data.CR;
using Monitor.Data.Ofr;
using Monitor.Data.Pmt;
using Monitor.Data.Prd;
using Monitor.Data.Rcp;
using Monitor.Data.Store;

namespace Monitor.Data;

public class BorneoContext : DbContext
{
    public BorneoContext(DbContextOptions<BorneoContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Application> Applications { get; set; }

    public virtual DbSet<ApplicationApproval> ApplicationApprovals { get; set; }

    public virtual DbSet<IntegrationMessageLog> IntegrationMessageLogs { get; set; }

    public virtual DbSet<Log> Logs { get; set; }

    public virtual DbSet<Product> Products { get; set; }

    public virtual DbSet<AdditionalProduct> AdditionalProducts { get; set; }

    public virtual DbSet<Receipt> Receipts { get; set; }

    public virtual DbSet<Payment> Payments { get; set; }

    public virtual DbSet<PaymentWay> PaymentWays { get; set; }

    public virtual DbSet<Route> Routes { get; set; }

    public virtual DbSet<FiscalEventLog> FiscalEventLogs { get; set; }

    public virtual DbSet<OperationLog> OperationLogs { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.UseCollation("Cyrillic_General_100_CI_AS");

        modelBuilder.Entity<Application>(entity =>
        {
            entity.ToTable("Application", "App");

            entity.HasIndex(e => e.CreatedOn, "IX_Application_CreatedOn");

            entity.HasIndex(e => e.OriginalApplicationId, "IX_Application_OriginalApplicationId");

            entity.HasIndex(e => e.RescoringDate, "IX_Application_RescoringDate");

            entity.HasIndex(e => e.Uid, "IX_Application_Uid");

            entity.HasIndex(e => e.ClientUid, "IX_ClientUid");

            entity.Property(e => e.Amount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
            entity.Property(e => e.Uid).HasMaxLength(38);

            entity.HasOne(d => d.OriginalApplication).WithMany(p => p.InverseOriginalApplication).HasForeignKey(d => d.OriginalApplicationId);
        });

        modelBuilder.Entity<ApplicationApproval>(entity =>
        {
            entity.ToTable("ApplicationApproval", "App");

            entity.HasIndex(e => e.ApplicationId, "IX_ApplicationApproval_ApplicationId");

            entity.HasIndex(e => e.CreatedOn, "IX_ApplicationApproval_CreatedOn");

            entity.HasIndex(e => e.ExpiryDate, "IX_ApplicationApproval_ExpiryDate");

            entity.HasIndex(e => new { e.ExpiryDate, e.ProductId }, "IX_ApplicationApproval_ExpiryDate_ProductId");

            entity.HasIndex(e => e.ProductId, "IX_ApplicationApproval_ProductId");

            entity.Property(e => e.IsPermanentPercent).HasDefaultValue(true);
            entity.Property(e => e.MaxAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.MinAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.PenaltyPercent).HasColumnType("decimal(18, 3)");
            entity.Property(e => e.PercentPerDay).HasColumnType("decimal(18, 3)");


            entity.Property(e => e.RecommendedByScore).HasDefaultValue(true);
            entity.Property(e => e.ReductionFactor).HasColumnType("decimal(18, 3)");
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();

            entity.HasOne(d => d.Application).WithMany(p => p.ApplicationApprovals).HasForeignKey(d => d.ApplicationId);
        });

        modelBuilder.Entity<IntegrationMessageLog>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Store.IntegrationMessageLog");

            entity.ToTable("IntegrationMessageLog", "Store");

            entity.HasIndex(e => e.CorrelationUuid, "IX_CorrelationUuid");

            entity.HasIndex(e => e.CorrelationUuid, "NonClusteredIndex-20180117-122006");

            entity.Property(e => e.CreatedOn).HasColumnType("datetime");
            entity.Property(e => e.ServiceUuid)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Log>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Store.Log");

            entity.ToTable("Log", "Store");

            entity.HasIndex(e => e.CorrelationUuid, "IX_CorrelationUuid");

            entity.HasIndex(e => e.CreatedOn, "IX_CreatedOn");

            entity.HasIndex(e => e.Severity, "IX_Severity");

            entity.Property(e => e.NodeId)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.ServiceUuid)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Prd.Product");

            entity.ToTable("Product", "Prd");

            entity.HasIndex(e => e.ContractNumber, "IX_ContractNumber")
                .IsUnique()
                .HasFillFactor(90);

            entity.HasIndex(e => e.ProductType, "IX_Prd_Product_ProductType");

            entity.HasIndex(e => e.ClientId, "IX_prd_Product_ClientId").HasFillFactor(90);

            entity.HasIndex(e => e.CreatedOn, "IX_prd_Product_CreatedOn");

            entity.HasIndex(e => e.StartedOn, "IX_prd_Product_StartedOn").HasFillFactor(90);

            entity.Property(e => e.Amount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.ConditionSnapshot).IsRequired();

            entity.Property(e => e.ContractNumber)
                .IsRequired()
                .HasMaxLength(40);

            entity.Property(e => e.Currency)
                .IsRequired()
                .HasMaxLength(6)
                .HasDefaultValueSql("((810))");

            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();

            entity.Property(e => e.Uid).HasMaxLength(38);
        });

        modelBuilder.Entity<AdditionalProduct>(entity =>
        {
            entity.ToTable("AdditionalProduct", "Ofr");

            entity.HasIndex(e => e.ClientId, "IX_ofr_AdditionalProduct_ClientId");

            entity.HasIndex(e => e.ContractNumber, "IX_ofr_AdditionalProduct_ContractNumber").IsUnique();

            entity.HasIndex(e => e.RelatedProductUid, "IX_ofr_AdditionalProduct_ProductUid");

            entity.Property(e => e.ContractNumber)
                .IsRequired()
                .HasMaxLength(40);
            entity.Property(e => e.PaymentSource).HasDefaultValue(1);
            entity.Property(e => e.RelatedProductUid).HasMaxLength(38);
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.Entity<Receipt>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Rcp.Receipt");

            entity.ToTable("Receipt", "Rcp");

            entity.HasIndex(e => e.ExternalUid, "IX_ExternalUid").IsUnique();

            entity.HasIndex(e => new { e.FiscalEntityId, e.FiscalEntityType }, "IX_PaymentId");

            entity.Property(e => e.FiscalEntityType).HasDefaultValue(1);
            entity.Property(e => e.Sum).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.Entity<Payment>(entity =>
        {
            entity.ToTable("Payment", "Pmt");

            entity.HasIndex(e => e.PaymentWayId, "IX_Payment_PaymentWayId");

            entity.HasIndex(e => new { e.ContractNumber, e.PaymentWayId }, "IX_pmt_Payment_Contractnumber").HasFillFactor(85);

            entity.HasIndex(e => e.Order, "IX_pmt_Payment_Order");

            entity.HasIndex(e => new { e.PaymentStatus, e.CreatedOn }, "IX_pmt_Payment_Status_CreatedOn").HasFillFactor(80);

            entity.HasIndex(e => new { e.PaymentWayId, e.PaymentType, e.PaymentStatus, e.CreatedOn }, "Ix_pmt_Payment_PWid_PT_PS_CreatedOn").HasFillFactor(80);

            entity.Property(e => e.Amount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.CommissionAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.ContractNumber).HasMaxLength(255);
            entity.Property(e => e.Order).HasMaxLength(50);
            entity.Property(e => e.OrderDescription).HasMaxLength(2000);
            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();

            entity.HasOne(d => d.PaymentWay).WithMany(p => p.Payments).HasForeignKey(d => d.PaymentWayId);
        });

        modelBuilder.Entity<PaymentWay>(entity =>
        {
            entity.ToTable("PaymentWay", "Pmt");

            entity.HasIndex(e => e.CounterpartyType, "IX_PaymentWay_CounterpartyType");

            entity.HasIndex(e => e.RouteId, "IX_PaymentWay_RouteId");

            entity.Property(e => e.Description).HasMaxLength(200);
            entity.Property(e => e.OfferLink).HasMaxLength(100);
            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();

            entity.HasOne(d => d.Route).WithMany(p => p.PaymentWays)
                .HasForeignKey(d => d.RouteId)
                .OnDelete(DeleteBehavior.ClientSetNull);
        });

        modelBuilder.Entity<Route>(entity =>
        {
            entity.ToTable("Route", "Pmt");

            entity.HasIndex(e => new { e.Direction, e.Way, e.Provider }, "IX_Route_Direction_Way_Provider").IsUnique();

            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.Entity<InsurancePolicy>(entity =>
        {
            entity.ToTable("InsurancePolicy", "Ofr");

            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.AgentCode).HasMaxLength(50);
            entity.Property(e => e.Amount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.CostCoefficient).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.InsuranceSum).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.OrganizationCode).HasMaxLength(50);
            entity.Property(e => e.Premium).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.TermCostCoefficient).HasColumnType("decimal(18, 2)");
        });

        modelBuilder.Entity<FiscalEventLog>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Rcp.PaymentEventLog");

            entity.ToTable("FiscalEventLog", "Rcp");

            entity.HasIndex(e => new { e.FiscalEntityId, e.FiscalEntityType }, "IX_PaymentId");

            entity.Property(e => e.EventType).HasDefaultValue(1);
            entity.Property(e => e.FiscalEntityType).HasDefaultValue(1);
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.Entity<OperationLog>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Prd.OperationLog");

            entity.ToTable("OperationLog", "Prd");

            entity.HasIndex(e => e.OperationDate, "IX_OperationDate");

            entity.HasIndex(e => new { e.ProductId, e.OperationDate, e.Number, e.Suspended }, "UQ_prd_OperationLog_ProductId_OperationDate_Number_Suspended")
                .IsUnique()
                .HasFillFactor(75);

            entity.Property(e => e.CommandType).IsRequired();

            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();

            entity.HasOne(d => d.Product).WithMany(p => p.OperationLogs)
                .HasForeignKey(d => d.ProductId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Prd.OperationLog_Prd.Product_Product_Id");
        });

        modelBuilder.Entity<PdnInfoRequest>(entity =>
        {
            entity.ToTable("PdnInfoRequest", "CR");

            entity.HasIndex(e => new { e.ProductId, e.IsActual }, "IX_PdnInfoRequest_ProductId_IsActual")
                .IsUnique()
                .HasFilter("([IsActual]=(1))");

            entity.HasIndex(e => e.ProductId, "IX_cr_PdnInfoRequest");

            entity.Property(e => e.IsActual).HasDefaultValue(true);
            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.Entity<PdnInfo>(entity =>
        {
            entity.ToTable("PdnInfo", "CR");

            entity.HasIndex(e => e.RequestId, "IX_RequestId_Inc_Pdn");

            entity.Property(e => e.ClientBurdenAvgIncomeDb)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_AvgIncomeDb");
            entity.Property(e => e.ClientBurdenAvgIncomeNbk)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_AvgIncomeNbk");
            entity.Property(e => e.ClientBurdenAvgIncomeSource).HasColumnName("ClientBurden_AvgIncomeSource");
            entity.Property(e => e.ClientBurdenAvgPaymentEqu)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_AvgPaymentEqu");
            entity.Property(e => e.ClientBurdenAvgPaymentFrontend).HasColumnName("ClientBurden_AvgPaymentFrontend");
            entity.Property(e => e.ClientBurdenAvgPaymentNbk)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_AvgPaymentNbk");
            entity.Property(e => e.ClientBurdenAvgPaymentNewLoan)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_AvgPaymentNewLoan");
            entity.Property(e => e.ClientBurdenAvgPaymentOw)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_AvgPaymentOw");
            entity.Property(e => e.ClientBurdenAvgPaymentSource).HasColumnName("ClientBurden_AvgPaymentSource");
            entity.Property(e => e.ClientBurdenClientIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_ClientIncome");
            entity.Property(e => e.ClientBurdenClientIncomeEqu)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_ClientIncomeEqu");
            entity.Property(e => e.ClientBurdenFullClientIncome)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_FullClientIncome");
            entity.Property(e => e.ClientBurdenHeadHunterIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_HeadHunterIncome");
            entity.Property(e => e.ClientBurdenHeadHunterWithExtraIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_HeadHunterWithExtraIncome");
            entity.Property(e => e.ClientBurdenIncomeInfoFromCb).HasColumnName("ClientBurden_IncomeInfoFromCb");
            entity.Property(e => e.ClientBurdenIncomeSourceFromCb).HasColumnName("ClientBurden_IncomeSourceFromCb");
            entity.Property(e => e.ClientBurdenKoIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_KoIncome");
            entity.Property(e => e.ClientBurdenMtsIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_MtsIncome");
            entity.Property(e => e.ClientBurdenScbModelIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_ScbModelIncome");
            entity.Property(e => e.ClientBurdenSumPayment)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_SumPayment");
            entity.Property(e => e.ClientBurdenUsedIncomeAmount)
                .HasColumnType("decimal(28, 8)")
                .HasColumnName("ClientBurden_UsedIncomeAmount");
            entity.Property(e => e.ClientBurdenVersion).HasColumnName("ClientBurden_Version");
            entity.Property(e => e.ClientBurdenVkIncome)
                .HasColumnType("decimal(18, 2)")
                .HasColumnName("ClientBurden_VkIncome");
            entity.Property(e => e.LoadCalculationFact).HasDefaultValue(1);
            entity.Property(e => e.Pdn).HasColumnType("decimal(18, 8)");
            entity.Property(e => e.PdnExternal).HasColumnType("decimal(18, 8)");
            entity.Property(e => e.PdnInternal).HasColumnType("decimal(18, 8)");
            entity.Property(e => e.Timestamp)
                .IsRequired()
                .IsRowVersion()
                .IsConcurrencyToken();
        });

        modelBuilder.HasSequence("AdditionalContractNumberCounter", "Doc").StartsAt(8000000L);
        modelBuilder.HasSequence("ClkSrvNumberCounter", "Doc")
            .HasMin(0L)
            .HasMax(9999999L);
        modelBuilder.HasSequence("ContractNumberCounter", "Doc").StartsAt(8000000L);
        modelBuilder.HasSequence<int>("DocumentRegisterLine", "Acc").StartsAt(100000L);
        modelBuilder.HasSequence("InquiryNumberCounter", "Doc");
        modelBuilder.HasSequence("InsuranceNumberCounter", "Doc");
        modelBuilder.HasSequence("InsurancePECONumberCounter", "Doc");
        modelBuilder.HasSequence("InsuranceRGSNumberCounter", "Doc").StartsAt(0L);
        modelBuilder.HasSequence("LegalAdvaKongaNumberCounter", "Doc")
            .HasMin(0L)
            .HasMax(9999999L);
        modelBuilder.HasSequence("LegalD2NumberCounter", "Doc")
            .HasMin(0L)
            .HasMax(99999L);
        modelBuilder.HasSequence("LegalNumberCounter", "Doc")
            .HasMin(0L)
            .HasMax(999999999L);
        modelBuilder.HasSequence<int>("OperationRegisterLine", "Acc");
    }
}

using Microsoft.EntityFrameworkCore;
using Monitor.Data.App;
using Monitor.Data.Prd;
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

//    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
//#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
//        => optionsBuilder.UseSqlServer("Server=localhost,1433;Database=LimeClientMonitorDb;User Id=sa;Password=YourStrong@Passw0rd;Encrypt=False;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.UseCollation("Cyrillic_General_100_CI_AS");

        modelBuilder.Entity<Application>(entity =>
        {
            entity.ToTable("Application", "App");

            entity.HasIndex(e => e.ClientId, "IX_Application_ClientId");

            entity.HasIndex(e => e.CreatedOn, "IX_Application_CreatedOn");

            entity.HasIndex(e => e.Uid, "IX_Application_Uid");

            entity.Property(e => e.Amount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
            entity.Property(e => e.Uid).HasMaxLength(38);
        });

        modelBuilder.Entity<ApplicationApproval>(entity =>
        {
            entity.ToTable("ApplicationApproval", "App");

            entity.HasIndex(e => e.ApplicationId, "IX_ApplicationApproval_ApplicationId");

            entity.HasIndex(e => e.CreatedOn, "IX_ApplicationApproval_CreatedOn");

            entity.HasIndex(e => e.ExpiryDate, "IX_ApplicationApproval_ExpiryDate");

            entity.HasIndex(e => new { e.ExpiryDate, e.ProductId }, "IX_ApplicationApproval_ExpiryDate_ProductId");

            entity.HasIndex(e => e.ProductId, "IX_ApplicationApproval_ProductId");

            entity.Property(e => e.MaxAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.MinAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.PenaltyPercent)
                .HasDefaultValueSql("((0.0))")
                .HasColumnType("decimal(18, 2)");
            entity.Property(e => e.PercentPerDay).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.RecommendedByScore).HasDefaultValue(true);
            entity.Property(e => e.ReductionFactor).HasColumnType("decimal(18, 2)");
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
            entity.Property(e => e.ContractNumber).HasMaxLength(40);
            entity.Property(e => e.Currency)
                .HasMaxLength(6)
                .HasDefaultValueSql("((810))");
            entity.Property(e => e.Timestamp)
                .IsRowVersion()
                .IsConcurrencyToken();
            entity.Property(e => e.Uid).HasMaxLength(38);
        });
    }
}

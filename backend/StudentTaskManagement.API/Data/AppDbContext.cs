using Microsoft.EntityFrameworkCore;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.Data;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Student> Students => Set<Student>();

    public DbSet<TaskItem> TaskItems => Set<TaskItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Student>(student =>
        {
            student.ToTable("Students");
            student.HasKey(entity => entity.StudentId);

            student.Property(entity => entity.FullName)
                .HasMaxLength(150)
                .IsRequired();

            student.Property(entity => entity.Email)
                .HasMaxLength(320)
                .IsRequired();

            student.HasIndex(entity => entity.Email)
                .IsUnique()
                .HasDatabaseName("UX_Students_Email");

            student.Property(entity => entity.CreatedAt)
                .HasColumnType("datetime2")
                .HasDefaultValueSql("SYSUTCDATETIME()");
        });

        modelBuilder.Entity<TaskItem>(task =>
        {
            task.ToTable("TaskItems", table =>
            {
                table.HasCheckConstraint(
                    "CK_TaskItems_Priority",
                    "[Priority] IN ('Low', 'Medium', 'High')");
                table.HasCheckConstraint(
                    "CK_TaskItems_Status",
                    "[Status] IN ('NotStarted', 'InProgress', 'Completed')");
            });

            task.HasKey(entity => entity.TaskId);

            task.Property(entity => entity.Title)
                .HasMaxLength(200)
                .IsRequired();

            task.Property(entity => entity.Description)
                .HasMaxLength(2000);

            task.Property(entity => entity.DueDate)
                .HasColumnType("date");

            task.Property(entity => entity.Priority)
                .HasConversion<string>()
                .HasMaxLength(16)
                .IsRequired();

            task.Property(entity => entity.Status)
                .HasConversion<string>()
                .HasMaxLength(20)
                .IsRequired();

            task.Property(entity => entity.CreatedAt)
                .HasColumnType("datetime2")
                .HasDefaultValueSql("SYSUTCDATETIME()");

            task.HasOne(entity => entity.Student)
                .WithMany(entity => entity.Tasks)
                .HasForeignKey(entity => entity.StudentId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("FK_TaskItems_Students_StudentId");
        });
    }
}

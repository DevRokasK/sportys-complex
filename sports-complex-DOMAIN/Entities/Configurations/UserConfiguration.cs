using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace sports_complex_DOMAIN.Entities.Configurations;

public class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable("Users");

        builder
            .HasOne(u => u.Administrator)
            .WithOne(a => a.User)
            .HasForeignKey<Administrator>(a => a.Id);

        builder
            .HasOne(u => u.Client)
            .WithOne(c => c.User)
            .HasForeignKey<Client>(c => c.Id);

        builder.Property(u => u.AvatarUrl);

        builder
            .Property(u => u.DateBirth)
            .IsRequired();

        builder.Property(u => u.FirstName);

        builder.Property(u => u.LastName);

        builder
            .Property(u => u.Email)
            .IsRequired();

        builder
            .Property(u => u.NormalizedEmail)
            .IsRequired()
            .HasConversion(e => (e ?? "").ToUpper(), e => e.ToUpper());

        builder
            .Property(u => u.EmailConfirmed)
            .IsRequired();

        builder
            .Property(u => u.PasswordHash)
            .IsRequired();

        builder
            .Property(u => u.PhoneNumber)
            .IsRequired();

        builder
            .Property(u => u.UserName)
            .IsRequired();

        builder
            .Property(u => u.NormalizedUserName)
            .IsRequired()
            .HasConversion(e => (e ?? "").ToUpper(), e => e.ToUpper());

        builder.HasKey(u => u.Id);
    }
}
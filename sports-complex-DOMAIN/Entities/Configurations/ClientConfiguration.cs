using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace sports_complex_DOMAIN.Entities.Configurations;

public class ClientConfiguration : IEntityTypeConfiguration<Client>
{
    public void Configure(EntityTypeBuilder<Client> builder)
    {
        builder.ToTable("Clients");

        builder
            .HasOne(c => c.User)
            .WithOne(u => u.Client)
            .HasForeignKey<Client>(c => c.Id);

        builder
            .Property(c => c.Blocked)
            .IsRequired();

        builder
            .Property(c => c.DamageUnpaid)
            .IsRequired();

        builder
            .Property(c => c.DateRegister)
            .IsRequired();

        builder
            .Property(c => c.DateLastLogin)
            .IsRequired();

        builder.HasKey(c => c.Id);
    }
}
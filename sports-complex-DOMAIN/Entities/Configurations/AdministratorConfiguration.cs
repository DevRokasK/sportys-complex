using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace sports_complex_DOMAIN.Entities.Configurations;

public class AdministratorConfiguration : IEntityTypeConfiguration<Administrator>
{
    public void Configure(EntityTypeBuilder<Administrator> builder)
    {
        builder.ToTable("Administrators");

        builder
            .HasOne(a => a.User)
            .WithOne(u => u.Administrator)
            .HasForeignKey<Administrator>(a => a.Id);

        builder
            .Property(a => a.Address)
            .IsRequired();

        builder
            .Property(a => a.IBAN)
            .IsRequired();

        builder
            .Property(a => a.PersonalCode)
            .IsRequired();
        
        builder.HasKey(a => a.Id);
    }
}
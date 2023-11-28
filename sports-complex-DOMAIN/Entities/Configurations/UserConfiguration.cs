using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace sports_complex_DOMAIN.Entities.Configurations;

public class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder
            .Property(u => u.AvatarUrl)
            .IsRequired(false);
        
        builder
            .Property(u => u.FirstName)
            .IsRequired(false);
        
        builder
            .Property(u => u.LastName)
            .IsRequired(false);

        builder.ToTable("Users");
    }
}
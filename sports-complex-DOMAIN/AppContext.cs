using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Entities.Configurations;

namespace sports_complex_DOMAIN;

public class AppContext : DbContext
{
    public DbSet<Administrator>? Administrators { get; set; }
    public DbSet<Client>? Clients { get; set; }
    public DbSet<User>? Users { get; set; }

    public AppContext()
    {
        Database.Migrate();
    }
    
    public AppContext(DbContextOptions<AppContext> options) : base(options)
    {
        Database.Migrate();
    }

    protected override void OnConfiguring(DbContextOptionsBuilder builder)
    {
        builder.UseSqlite("Data Source=./SportsComplex.db");
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfiguration(new UserConfiguration());
        modelBuilder.ApplyConfiguration(new AdministratorConfiguration());
        modelBuilder.ApplyConfiguration(new ClientConfiguration());
    }
}
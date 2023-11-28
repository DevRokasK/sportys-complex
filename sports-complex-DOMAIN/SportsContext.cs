using System.Reflection;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Entities.Configurations;

namespace sports_complex_DOMAIN;

public sealed class SportsContext : IdentityDbContext<User, IdentityRole<int>, int>
{
    public DbSet<Administrator> Administrators { get; set; }
    public DbSet<Client> Clients { get; set; }
    public DbSet<User> Users { get; set; }

    public SportsContext() { }

    public SportsContext(DbContextOptions<SportsContext> options) : base(options) { }

    protected override void OnConfiguring(DbContextOptionsBuilder builder)
    {
        base.OnConfiguring(builder);

        builder.UseSqlite("Data Source=../SportsComplex.db");
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.ApplyConfigurationsFromAssembly(Assembly.GetAssembly(typeof(UserConfiguration))!);
    }
}
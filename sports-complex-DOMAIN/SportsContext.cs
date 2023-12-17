using System.Reflection;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Entities.Configurations;
using sports_complex_DOMAIN.Entities.Seed;

namespace sports_complex_DOMAIN;

public sealed class SportsContext : IdentityDbContext<User, IdentityRole<int>, int>
{
    public DbSet<Activity> Activities { get; set; }

    public DbSet<Administrator> Administrators { get; set; }

    public DbSet<Client> Clients { get; set; }

    public DbSet<Reservation> Reservations { get; set; }

    public DbSet<ReservationStatus> ReservationsStatus { get; set; }

    public DbSet<ReservedActivity> ReservedActivities { get; set; }

    public DbSet<RoomActivity> RoomActivities { get; set; }

    public DbSet<RoomReport> RoomReports { get; set; }

    public DbSet<Room> Rooms { get; set; }

    public DbSet<Review> Reviews { get; set; }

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

        builder
            .Entity<User>()
            .HasData(new UserSeed().Get());

        builder
            .Entity<Administrator>()
            .HasData(new AdministratorSeed().Get());

        builder
            .Entity<ReservationStatus>()
            .HasData(new ReservationStatusSeed().Get());

        builder
            .Entity<Activity>()
            .HasData(new ActivitySeed().Get());
    }
}
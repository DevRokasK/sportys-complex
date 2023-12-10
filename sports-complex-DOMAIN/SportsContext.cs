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
    public DbSet<Reservation> Reservations { get; set; }
    public DbSet<ReservedActivity> ReservedActivities { get; set; }
    public DbSet<ReservationStatus> ReservationsStatus { get; set; }
    public DbSet<Room> Rooms { get; set; }
    public DbSet<RoomReport> RoomReports { get; set; }
    public DbSet<Activity> Activities { get; set; }
    public DbSet<RoomActivity> RoomActivities { get; set; }
    public DbSet<Review> Reviews { get; set; }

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
            .HasData(new User
            {
                Id = 1,
                FirstName = "Sports",
                LastName = "Complex",
                UserName = "Admin",
                NormalizedUserName = "ADMIN",
                Email = "admin@sportscontext.com",
                NormalizedEmail = "ADMIN@SPORTSCONTEXT.COM",
                EmailConfirmed = true,
                SecurityStamp = Guid.NewGuid().ToString(),
                PhoneNumber = "0000000000",
                PhoneNumberConfirmed = true,
                TwoFactorEnabled = false,
                PasswordHash = "AQAAAAIAAYagAAAAEFe2TbCxEcH6RkTQF2aiW3z50mehAMeEmo2gNrl1XjUupN7WXyctR3/yUxBm+2hyBg==",
                LockoutEnabled = false,
                AccessFailedCount = 0,
                AvatarUrl = null,
                TokenRefresh = null,
                TokenRefreshExpires = null,
                DateBirth = DateTime.Today - TimeSpan.FromDays(365 * 30)
            });

        builder
            .Entity<Administrator>()
            .HasData(new Administrator
            {
                Id = 1,
                UserId = 1,
                Address = "Kaunas",
                IBAN = "LT25688641516199914",
                PersonalCode = "39307145517"
            });

        builder
            .Entity<ReservationStatus>()
            .HasData(
                new ReservationStatus
                {
                    Id = 1,
                    Name = "Nauja"
                },
                new ReservationStatus
                {
                    Id = 2,
                    Name = "Patvirtinta"
                },
                new ReservationStatus
                {
                    Id = 3,
                    Name = "Baigta"
                },
                new ReservationStatus
                {
                    Id = 4,
                    Name = "Atšaukta"
                },
                new ReservationStatus
                {
                    Id = 5,
                    Name = "Neatvykta"
                });
    }
}
namespace sports_complex_DOMAIN.Entities.Seed;

public class UserSeed : SeedBase<User>
{
    public UserSeed()
    {
        With(new User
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
    }
}
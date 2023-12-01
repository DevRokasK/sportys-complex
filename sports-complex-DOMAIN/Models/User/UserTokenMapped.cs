using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_DOMAIN.Models.User;

public class UserTokenMapped
{
    public TokenRefresh TokenRefresh { get; set; }

    public Entities.User User { get; set; }
}
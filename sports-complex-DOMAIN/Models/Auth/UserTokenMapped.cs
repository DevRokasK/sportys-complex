namespace sports_complex_DOMAIN.Models.Auth;

public class UserTokenMapped
{
    public TokenRefresh TokenRefresh { get; set; }

    public Entities.User User { get; set; }
}
namespace sports_complex_DOMAIN.Models.Auth;

public class LoginResponse
{
    public TokenRefresh RefreshToken { get; set; }

    public Entities.User User { get; set; }
}
namespace sports_complex_DOMAIN.Models.Auth;

public class TokenRefresh
{
    public DateTime? Expires { get; set; }

    public string? Token { get; set; }
}
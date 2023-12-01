namespace sports_complex_DOMAIN.Models.Auth;

public class LoginRequest
{
    public string? Email { get; set; }

    public string Password { get; set; }

    public string? UserName { get; set; }
}
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_DOMAIN.Models.Auth;

public class AuthSuccess
{
    public string TokenJwt { get; set; }

    public UserView User { get; set; }
}
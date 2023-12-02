using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_DOMAIN.Models.User.Create;

public class ClientCreateRequest
{
    public bool Blocked { get; set; }

    public double DamageUnpaid { get; set; }

    public DateTime DateLastLogin { get; set; }

    public DateTime DateRegister { get; set; }
    
    public bool EmailConfirmed { get; set; }

    public RegisterRequest UserRegisterRequest { get; set; }
}
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_DOMAIN.Models.User.Create;

public class AdministratorCreateRequest
{
    public string Address { get; set; }
    
    public bool EmailConfirmed { get; set; }

    public string BankNumber { get; set; }

    public string PersonalCode { get; set; }

    public RegisterRequest UserRegisterRequest { get; set; }
}
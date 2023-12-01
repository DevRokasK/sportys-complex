namespace sports_complex_DOMAIN.Models.Auth;

public class AdministratorCreateRequest
{
    public string Address { get; set; }

    public string IBAN { get; set; }

    public string PersonalCode { get; set; }

    public RegisterRequest Client { get; set; }
}
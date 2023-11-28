namespace sports_complex_DOMAIN.Models.Auth;

public class AdminRegister
{
    public string Address { get; set; }
    
    public string IBAN { get; set; }

    public string PersonalCode { get; set; }
    
    public ClientRegister Client { get; set; }
}
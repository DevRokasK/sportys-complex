namespace sports_complex_DOMAIN.Models.User.View;

public class AdministratorView
{
    public string Address { get; set; }
    
    public string BankNumber { get; set; }
    
    public int Id { get; set; }
    
    public string PersonalCode { get; set; }
    
    public UserView? User { get; set; }
}
namespace sports_complex_DOMAIN.Models.Auth;

public class ClientRegister
{
    public string? AvatarUrl { get; set; }
    
    public DateTime DateBirth { get; set; }

    public string Email { get; set; }

    public string? FirstName { get; set; }

    public string? LastName { get; set; }

    public string Password { get; set; }
    
    public string PasswordConfirm { get; set; }

    public string Phone { get; set; }
    
    public string UserName { get; set; }
}
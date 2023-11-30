namespace sports_complex_DOMAIN.Models.User;

public class UserView
{
    public AdministratorView? Administrator { get; set; }
    
    public string? AvatarUrl { get; set; }
    
    public ClientView? Client { get; set; }

    public DateTime DateBirth { get; set; }

    public string Email { get; set; }

    public bool EmailVerified { get; set; }

    public string? FirstName { get; set; }

    public int Id { get; set; }

    public string? LastName { get; set; }

    public string Phone { get; set; }

    public string? Role { get; set; }

    public string UserName { get; set; }
}
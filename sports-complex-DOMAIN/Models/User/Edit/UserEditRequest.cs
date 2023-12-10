namespace sports_complex_DOMAIN.Models.User.Edit;

public class UserEditRequest
{
    public AdministratorEditRequest? Administrator { get; set; }
    
    public string AvatarUrl { get; set; }
    
    public ClientEditRequest? Client { get; set; }
    
    public DateTime DateBirth { get; set; }
    
    public string Email { get; set; }
    
    public bool EmailConfirmed { get; set; }
    
    public string FirstName { get; set; }
    
    public int Id { get; set; }
    
    public string LastName { get; set; }
    
    public string? Password { get; set; }
    
    public string? PasswordConfirm { get; set; }

    public string Phone { get; set; }
    
    public string UserName { get; set; }
}
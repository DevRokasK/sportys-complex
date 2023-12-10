namespace sports_complex_DOMAIN.Models.User.Create;

public class UserCreateRequest
{
    public AdministratorCreateRequest? Administrator { get; set; }

    public string? AvatarUrl { get; set; }

    public ClientCreateRequest? Client { get; set; }

    public DateTime DateBirth { get; set; }

    public string? Email { get; set; }

    public bool EmailConfirmed { get; set; }

    public string? FirstName { get; set; }

    public string? LastName { get; set; }

    public string? Password { get; set; }

    public string? PasswordConfirm { get; set; }

    public string? Phone { get; set; }

    public string? UserName { get; set; }
}
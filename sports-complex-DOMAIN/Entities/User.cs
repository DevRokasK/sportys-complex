using Microsoft.AspNetCore.Identity;

namespace sports_complex_DOMAIN.Entities;

public class User : IdentityUser<int>
{
    public virtual Administrator Administrator { get; set; }

    public string? AvatarUrl { get; set; }

    public virtual Client Client { get; set; }

    public DateTime DateBirth { get; set; }

    public string? FirstName { get; set; }

    public string? LastName { get; set; }
    
    public string? TokenRefresh { get; set; }
    
    public DateTime? TokenRefreshExpires { get; set; }
}
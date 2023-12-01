using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_DOMAIN.Services;

public interface IAuthService
{
    string GenerateJwtToken(User user);
    
    TokenRefresh GenerateRefreshToken();
    
    Task<Result<UserTokenMapped>> RefreshTokenAsync(string token, string userName);

    Task<Result<User>> RegisterAdminAsync(AdministratorCreateRequest model);

    Task<Result<UserTokenMapped>> RegisterAsync(RegisterRequest model);
}
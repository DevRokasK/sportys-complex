using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_DOMAIN.Services;

public interface IAuthService
{
    string GenerateJwtToken(User user);

    TokenRefresh GenerateRefreshToken();
    
    Task<Result<TokenRefresh>> LoginAsync(User user);

    Task<Result<UserTokenMapped>> RefreshTokenAsync(string token, string userName);

    Task<Result<UserTokenMapped>> RegisterAsync(RegisterRequest model);
    
    Task SendEmailConfirmationTokenAsync(User user);
}
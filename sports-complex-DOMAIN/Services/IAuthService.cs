using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_DOMAIN.Services;

public interface IAuthService
{
    Task<Result<EmailConfirmState>> ConfirmEmailAsync(int userId, string confirmCode);
    
    string GenerateJwtToken(User user);

    TokenRefresh GenerateRefreshToken();
    
    Task<Result<LoginResponse>> LoginAsync(LoginRequest model);
    
    Task<Result> LogoutAsync(string userName, string refreshToken);

    Task<Result<UserTokenMapped>> RefreshTokenAsync(string token, string userName);

    Task<Result<UserTokenMapped>> RegisterAsync(RegisterRequest model);
    
    Task<Result> SendEmailConfirmationTokenAsync(int userId);
    
    Task SendEmailConfirmationTokenAsync(User user);
}
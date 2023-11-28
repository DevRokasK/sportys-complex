using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_DOMAIN.Services;

public interface IAuthService
{
    string GenerateJwtToken(User user);

    Task<Result<User>> RegisterAdminAsync(AdminRegister model);

    Task<Result<User>> RegisterAsync(ClientRegister model);
}
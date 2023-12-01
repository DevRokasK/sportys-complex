using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_DOMAIN.Services;

public interface IUserService
{
    Task<Result<User>> CreateAdminAsync(AdministratorCreateRequest model);

    Task<Result<User>> CreateClientAsync(ClientCreateRequest model);

    string GetRole(User user);

    Task<bool> IsAlreadyRegisteredAsync(string email, string userName);
}
using sports_complex_DOMAIN.Entities;

namespace sports_complex_DOMAIN.Services;

public interface IUserService
{
    string GetRole(User user);
}
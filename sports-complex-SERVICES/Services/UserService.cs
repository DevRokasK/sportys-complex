using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class UserService : IUserService
{
    public string GetRole(User user)
    {
        return user.Client is null
            ? user.Administrator is null
                ? Role.None
                : Role.Administrator
            : Role.Client;
    }
}
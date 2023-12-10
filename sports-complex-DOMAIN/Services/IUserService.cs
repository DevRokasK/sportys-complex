using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;

namespace sports_complex_DOMAIN.Services;

public interface IUserService
{
    Task<Result<int>> CreateUserAsync(UserCreateRequest model);
    
    Task<Result> DeleteUserAsync(int id, string requesterRefreshToken);
    
    Task<Result> EditUserAsync(int id, UserEditRequest model);
    
    Task<IEnumerable<User>> GetAllAsync();
    
    Task<Result<User>> GetByIdAsync(int id);
    
    Task<Result<User>> GetByUserNameAsync(string userName);
    
    string GetRole(User user);

    Task<bool> IsAlreadyRegisteredAsync(string email, string userName);
}
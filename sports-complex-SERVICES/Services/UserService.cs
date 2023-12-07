using System.Security.Cryptography;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class UserService : IUserService
{
    private readonly SportsContext _context;
    private readonly ILogger<UserService> _logger;
    private readonly IMapper _mapper;
    private readonly IValidator<UserCreateRequest> _userCreateValidator;
    private readonly IValidator<UserEditRequest> _userEditValidator;

    public UserService(SportsContext context, ILogger<UserService> logger, IMapper mapper,
        IValidator<UserCreateRequest> userCreateValidator, IValidator<UserEditRequest> userEditValidator)
    {
        _context = context;
        _logger = logger;
        _mapper = mapper;
        _userCreateValidator = userCreateValidator;
        _userEditValidator = userEditValidator;
    }

    public async Task<Result<int>> CreateUserAsync(UserCreateRequest model)
    {
        if (await IsAlreadyRegisteredAsync(model.Email, model.UserName))
        {
            return Result<int>.Failure("User with these credentials already exists");
        }

        var resultValidate = await _userCreateValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return Result<int>.Failure(resultValidate.Errors
                .Select(e => e.ErrorMessage)
                .ToList());
        }

        var user = _mapper.Map<User>(model);

        user.SecurityStamp = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

        user.PasswordHash = new PasswordHasher<User>().HashPassword(
            user,
            model.Password
        );

        await _context.Users.AddAsync(user);

        var result = await SaveContextWrapped($"User {model.UserName} creation failed");

        if (!result.Success)
        {
            return Result<int>.Failure(result.Message!);
        }

        return Result<int>.Ok(
            _context.Users
                .Where(u => u.UserName == model.UserName)
                .Include(u => u.Administrator)
                .Include(u => u.Client)
                .First()
                .Id
        );
    }

    public async Task<Result> DeleteUserAsync(int id, string requesterRefreshToken)
    {
        var user = await _context.Users
            .Where(u => u.Id == id)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync();

        if (user == null)
        {
            return new Result
            {
                Message = "User was not found"
            };
        }

        if (user.TokenRefresh == requesterRefreshToken)
        {
            return new Result
            {
                Message = "You cannot delete yourself"
            };
        }

        _context.Users.Remove(user);

        var result = await SaveContextWrapped($"User #{id} deletion failed");

        return !result.Success ? Result<User>.Failure(result.Message!) : Result.Ok();
    }

    public async Task<Result> EditUserAsync(int id, UserEditRequest model)
    {
        if (id != model.Id)
        {
            return new Result
            {
                Message = "User id mismatch"
            };
        }

        var user = await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.Id == model.Id);

        if (user == null)
        {
            return new Result
            {
                Message = "User was not found"
            };
        }

        var resultValidator = await _userEditValidator.ValidateAsync(model);

        if (!resultValidator.IsValid)
        {
            return new Result
            {
                Messages = resultValidator.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            };
        }

        if (model.UserName != user.UserName)
        {
            if (await _context.Users.AnyAsync(u => u.UserName == model.UserName))
            {
                return new Result
                {
                    Message = "Username already exists"
                };
            }
        }

        if (model.Email != user.Email)
        {
            if (await _context.Users.AnyAsync(u => u.Email == model.Email))
            {
                return new Result
                {
                    Message = "Email already exists"
                };
            }
        }

        _mapper.Map(model, user);

        if (!String.IsNullOrWhiteSpace(model.Password))
        {
            user.PasswordHash = new PasswordHasher<User>().HashPassword(user, model.Password);
        }

        var result = await SaveContextWrapped($"User {model.UserName} edit failed");

        return !result.Success ? Result<User>.Failure(result.Message!) : Result.Ok();
    }

    public async Task<IEnumerable<User>> GetAllAsync()
    {
        return await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .ToListAsync();
    }

    public async Task<Result<User>> GetByIdAsync(int id)
    {
        var user = await _context.Users
            .Where(u => u.Id == id)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync();

        return user is null ? Result<User>.Failure("User was not found") : Result<User>.Ok(user);
    }

    public async Task<Result<User>> GetByUserNameAsync(string userName)
    {
        var user = await _context.Users
            .Where(u => u.UserName == userName)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync();

        return user is null ? Result<User>.Failure("User was not found") : Result<User>.Ok(user);
    }

    public string GetRole(User user)
    {
        return user.Client is null
            ? user.Administrator is null
                ? Role.None
                : Role.Administrator
            : Role.Client;
    }

    public async Task<bool> IsAlreadyRegisteredAsync(string email, string userName)
    {
        var emailUpper = email.ToUpper();
        var userNameUpper = userName.ToUpper();

        return await _context.Users.AnyAsync(u =>
            u.NormalizedUserName == userNameUpper ||
            u.NormalizedEmail == emailUpper
        );
    }

    private async Task<Result> SaveContextWrapped(string? logErrorMessage = null)
    {
        try
        {
            await _context.SaveChangesAsync();

            return Result.Ok();
        }
        catch (Exception exception)
        {
            _logger.LogError(
                "{LogMessage}: {Message}",
                logErrorMessage ?? "Operation failed",
                exception.Message
            );

            return Result.Failure(exception.Message);
        }
    }
}
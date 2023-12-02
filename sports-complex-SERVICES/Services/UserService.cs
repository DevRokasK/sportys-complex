using System.Security.Cryptography;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.Data.Sqlite;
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
    private readonly IValidator<UserEditRequest> _userEditValidator;

    public UserService(SportsContext context, ILogger<UserService> logger, IMapper mapper,
        IValidator<UserEditRequest> userEditValidator)
    {
        _context = context;
        _logger = logger;
        _mapper = mapper;
        _userEditValidator = userEditValidator;
    }

    public async Task<Result<User>> CreateAdminAsync(AdministratorCreateRequest model)
    {
        if (await IsAlreadyRegisteredAsync(model.UserRegisterRequest.Email, model.UserRegisterRequest.UserName))
        {
            return Result<User>.Failure("User with these credentials already exists");
        }

        var administrator = _mapper.Map<Administrator>(model);

        administrator.User.SecurityStamp = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

        administrator.User.PasswordHash = new PasswordHasher<User>().HashPassword(
            administrator.User,
            model.UserRegisterRequest.Password
        );

        try
        {
            await _context.Administrators.AddAsync(administrator);
            await _context.SaveChangesAsync();

            return Result<User>.Ok(
                _context.Users
                    .Where(u => u.UserName == model.UserRegisterRequest.UserName)
                    .Include(u => u.Administrator)
                    .First()
            );
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<User>.Failure(exception.Message);
        }
    }

    public async Task<Result<User>> CreateClientAsync(ClientCreateRequest model)
    {
        if (await IsAlreadyRegisteredAsync(model.UserRegisterRequest.Email, model.UserRegisterRequest.UserName))
        {
            return Result<User>.Failure("User with these credentials already exists");
        }

        var client = _mapper.Map<Client>(model);

        client.User.SecurityStamp = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

        client.User.PasswordHash = new PasswordHasher<User>().HashPassword(
            client.User,
            model.UserRegisterRequest.Password
        );

        try
        {
            await _context.Clients.AddAsync(client);
            await _context.SaveChangesAsync();

            return Result<User>.Ok(
                _context.Users
                    .Where(u => u.UserName == model.UserRegisterRequest.UserName)
                    .Include(u => u.Client)
                    .First()
            );
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<User>.Failure(exception.Message);
        }
    }

    public async Task<Result> EditUserAsync(int id, UserEditRequest model)
    {
        var user = await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.Id == model.Id);

        if (user == null)
        {
            return new Result
            {
                Message = "User not found"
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

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} edit failed: {{0}}", exception.Message);

            return Result.Failure(exception.Message);
        }

        return Result.Ok();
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
            u.NormalizedUserName == userNameUpper || u.NormalizedEmail == emailUpper);
    }

    private static Exception ResolveException(Exception exception)
    {
        var exceptionInner = exception;

        while (exceptionInner.InnerException is not null)
        {
            exceptionInner = exceptionInner.InnerException;

            if (exceptionInner is SqliteException sqliteException)
            {
                return sqliteException;
            }
        }

        return exception;
    }
}
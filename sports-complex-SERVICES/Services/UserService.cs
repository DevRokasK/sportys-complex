using System.Security.Cryptography;
using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class UserService : IUserService
{
    private readonly SportsContext _context;
    private readonly ILogger<UserService> _logger;
    private readonly IMapper _mapper;

    public UserService(SportsContext context, ILogger<UserService> logger, IMapper mapper)
    {
        _context = context;
        _logger = logger;
        _mapper = mapper;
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
            var exceptionInner = exception;

            while (exceptionInner.InnerException is not null)
            {
                exceptionInner = exceptionInner.InnerException;

                if (exceptionInner is SqliteException sqliteException)
                {
                    return Result<User>.Failure(sqliteException.Message);
                }
            }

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
            var exceptionInner = exception;

            while (exceptionInner.InnerException is not null)
            {
                exceptionInner = exceptionInner.InnerException;

                if (exceptionInner is SqliteException sqliteException)
                {
                    return Result<User>.Failure(sqliteException.Message);
                }
            }

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<User>.Failure(exception.Message);
        }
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
}
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class AuthService : IAuthService
{
    private readonly IValidator<RegisterRequest> _clientRegisterValidator;
    private readonly JwtConfiguration _configuration;
    private readonly SportsContext _context;
    private readonly IEmailService _emailService;
    private readonly ILogger<AuthService> _logger;
    private readonly IMapper _mapper;
    private readonly IValidator<LoginRequest> _userLoginValidator;
    private readonly UserManager<User> _userManager;
    private readonly IUserService _userService;

    public AuthService(
        IValidator<RegisterRequest> clientRegisterValidator,
        SportsContext context,
        IOptions<JwtConfiguration> configuration,
        IEmailService emailService,
        ILogger<AuthService> logger,
        IMapper mapper,
        IValidator<LoginRequest> userLoginValidator,
        UserManager<User> userManager,
        IUserService userService
    )
    {
        _clientRegisterValidator = clientRegisterValidator;
        _context = context;
        _configuration = configuration.Value;
        _emailService = emailService;
        _logger = logger;
        _mapper = mapper;
        _userLoginValidator = userLoginValidator;
        _userManager = userManager;
        _userService = userService;
    }

    public async Task<Result<EmailConfirmState>> ConfirmEmailAsync(int userId, string confirmCode)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);

        if (user is null)
        {
            return Result<EmailConfirmState>.Failure("User was not found");
        }

        if (user.EmailConfirmed)
        {
            return Result<EmailConfirmState>.Ok(EmailConfirmState.AlreadyConfirmed);
        }

        var token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(confirmCode));
        var result = await _userManager.ConfirmEmailAsync(user, token);

        return !result.Succeeded
            ? Result<EmailConfirmState>.Failure("Confirmation failed, provided token is not valid")
            : Result<EmailConfirmState>.Ok(EmailConfirmState.Confirmed);
    }

    public string GenerateJwtToken(User user)
    {
        var claims = new Claim[]
        {
            new(ClaimTypes.NameIdentifier, user.UserName!),
            new(ClaimTypes.Role, _userService.GetRole(user))
        };

        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration.Key)),
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            _configuration.Issuer,
            _configuration.Audience,
            claims,
            expires: DateTime.UtcNow.AddMinutes(15),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public TokenRefresh GenerateRefreshToken()
    {
        return new TokenRefresh
        {
            Expires = DateTime.UtcNow.AddMonths(1),
            Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64))
        };
    }

    public async Task<Result<LoginResponse>> LoginAsync(LoginRequest model)
    {
        var resultValidate = await _userLoginValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return Result<LoginResponse>.Failure(resultValidate.Errors
                .Select(e => e.ErrorMessage)
                .ToList());
        }

        var emailProvided = !String.IsNullOrWhiteSpace(model.Email);

        var user = _context.Users
            .Where(u => emailProvided ? u.Email == model.Email : u.UserName == model.UserName)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefault();

        if (user is null || !await _userManager.CheckPasswordAsync(user, model.Password))
        {
            return Result<LoginResponse>.Failure("Wrong credentials provided or user was not found");
        }

        if (user.Client?.Blocked ?? false)
        {
            return Result<LoginResponse>.Failure("Your account is blocked");
        }

        var tokenRefresh = new TokenRefresh
        {
            Expires = user.TokenRefreshExpires,
            Token = user.TokenRefresh!
        };

        if (tokenRefresh.Token == null || tokenRefresh.Expires == null || tokenRefresh.Expires < DateTime.Now)
        {
            tokenRefresh = GenerateRefreshToken();

            user.TokenRefresh = tokenRefresh.Token;
            user.TokenRefreshExpires = tokenRefresh.Expires;
        }

        if (user.Client is not null)
        {
            user.Client.DateLastLogin = DateTime.UtcNow;
        }

        var result = await SaveContextWrapped($"User {user.UserName} tried to login, but failed");

        return !result.Success
            ? Result<LoginResponse>.Failure(result.Message!)
            : Result<LoginResponse>.Ok(new LoginResponse
            {
                RefreshToken = tokenRefresh,
                User = user
            });
    }

    public async Task<Result> LogoutAsync(string userName, string refreshToken)
    {
        var result = await _userService.GetByUserNameAsync(userName);

        if (!result.Success)
        {
            return Result.Failure();
        }

        var user = result.Value!;

        if (user.TokenRefresh != refreshToken)
        {
            return Result.Failure();
        }

        user.TokenRefresh = null;
        user.TokenRefreshExpires = null;

        return await SaveContextWrapped($"User {user.UserName} tried to logout, but failed");
    }

    public async Task<Result<UserTokenMapped>> RefreshTokenAsync(string token, string userName)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.UserName == userName);

        if (user is null || user.TokenRefresh != token || user.TokenRefreshExpires < DateTime.Now)
        {
            return Result<UserTokenMapped>.Failure();
        }

        var tokenRefresh = GenerateRefreshToken();

        user.TokenRefresh = tokenRefresh.Token;
        user.TokenRefreshExpires = tokenRefresh.Expires;

        await _context.SaveChangesAsync();

        return Result<UserTokenMapped>.Ok(new UserTokenMapped
        {
            TokenRefresh = tokenRefresh,
            User = user
        });
    }

    public async Task<Result<UserTokenMapped>> RegisterAsync(RegisterRequest model)
    {
        var resultValidate = await _clientRegisterValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return Result<UserTokenMapped>.Failure(resultValidate.Errors
                .Select(e => e.ErrorMessage)
                .ToList());
        }

        if (await _userService.IsAlreadyRegisteredAsync(model.Email, model.UserName))
        {
            return Result<UserTokenMapped>.Failure("User with these credentials already exists");
        }

        var client = _mapper.Map<Client>(model);
        var tokenRefresh = GenerateRefreshToken();

        client.User.SecurityStamp = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

        client.User.PasswordHash = new PasswordHasher<User>().HashPassword(
            client.User,
            model.Password
        );

        client.User.TokenRefresh = tokenRefresh.Token;
        client.User.TokenRefreshExpires = tokenRefresh.Expires;

        await _context.Clients.AddAsync(client);

        try
        {
            await _context.SaveChangesAsync();

            var user = _context.Users
                .Where(u => u.UserName == model.UserName)
                .Include(u => u.Client)
                .First();

            await SendEmailConfirmationTokenAsync(user);

            return Result<UserTokenMapped>.Ok(new UserTokenMapped
            {
                TokenRefresh = tokenRefresh,
                User = user
            });
        }
        catch (Exception exception)
        {
            var exceptionInner = exception;

            while (exceptionInner.InnerException is not null)
            {
                exceptionInner = exceptionInner.InnerException;

                if (exceptionInner is SqliteException sqliteException)
                {
                    return Result<UserTokenMapped>.Failure(sqliteException.Message);
                }
            }

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<UserTokenMapped>.Failure(exception.Message);
        }
    }

    public async Task<Result> SendEmailConfirmationTokenAsync(int userId)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);

        if (user is null)
        {
            return new Result
            {
                Message = "User was not found"
            };
        }

        await SendEmailConfirmationTokenAsync(user);

        return Result.Ok();
    }

    public async Task SendEmailConfirmationTokenAsync(User user)
    {
        var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
        var code = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));

        var url = HtmlEncoder.Default.Encode(
            $"https://localhost:8088/api/auth/confirmEmail?id={user.Id}&code={code}"
        );

        await _emailService.SendEmailAsync(
            user.Email!,
            "[SPORTS-COMPLEX] Welcome! Please, confirm your account",
            $"""
             <h1>Welcome to SPORTS-COMPLEX!</h1>

             <p>
                 Please confirm your account by <a href='{url}'>clicking here</a>. If you can't click on the link,
                 please copy and paste the following URL in your browser: {url}
             </p>

             <p>
                 If you didn't register on our website, please ignore this message. Have a nice day! 🏀
             </p>
             """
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
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Microsoft.IdentityModel.Tokens;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class AuthService : IAuthService
{
    private readonly IConfiguration _configuration;
    private readonly SportsContext _context;
    private readonly IEmailService _emailService;
    private readonly ILogger<AuthService> _logger;
    private readonly UserManager<User> _userManager;
    private readonly IUserService _userService;

    public AuthService(SportsContext context, IConfiguration configuration, IEmailService emailService,
        ILogger<AuthService> logger,
        UserManager<User> userManager, IUserService userService)
    {
        _context = context;
        _configuration = configuration;
        _emailService = emailService;
        _logger = logger;
        _userManager = userManager;
        _userService = userService;
    }

    public string GenerateJwtToken(User user)
    {
        var claims = new Claim[]
        {
            new(ClaimTypes.NameIdentifier, user.UserName!),
            new(ClaimTypes.Role, _userService.GetRole(user))
        };

        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!)),
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            _configuration["Jwt:Issuer"]!,
            _configuration["Jwt:Audience"]!,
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

    public async Task<Result<User>> RegisterAdminAsync(AdministratorCreateRequest model)
    {
        var user = new User
        {
            AvatarUrl = model.Client.AvatarUrl,
            DateBirth = model.Client.DateBirth,
            Email = model.Client.Email,
            EmailConfirmed = true,
            FirstName = model.Client.FirstName,
            LastName = model.Client.LastName,
            PhoneNumber = model.Client.Phone,
            UserName = model.Client.UserName
        };

        try
        {
            var result = await _userManager.CreateAsync(user, model.Client.Password);

            if (!result.Succeeded)
            {
                _logger.LogError(
                    $"{nameof(User)} creation failed: {{0}}",
                    result.Errors
                        .Select(e => e.Description)
                        .Aggregate((a, b) => $"{a}\n{b}"));

                return Result<User>.Failure(result.Errors.Select(e => e.Description));
            }

            user = (await _userManager.FindByNameAsync(user.UserName))!;

            var administrator = new Administrator
            {
                Address = model.Address,
                IBAN = model.IBAN,
                PersonalCode = model.PersonalCode,
                UserId = user.Id
            };

            await _context.Administrators.AddAsync(administrator);
            await _context.SaveChangesAsync();

            user = _context.Users
                .Where(u => u.UserName == model.Client.UserName)
                .Include(u => u.Administrator)
                .First();

            return Result<User>.Ok(user);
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

    public async Task<Result<UserTokenMapped>> RegisterAsync(RegisterRequest model)
    {
        var user = new User
        {
            AvatarUrl = model.AvatarUrl,
            DateBirth = model.DateBirth,
            Email = model.Email,
            FirstName = model.FirstName,
            LastName = model.LastName,
            PhoneNumber = model.Phone,
            UserName = model.UserName
        };

        try
        {
            var result = await _userManager.CreateAsync(user, model.Password);

            if (!result.Succeeded)
            {
                _logger.LogError(
                    $"{nameof(User)} creation failed: {{0}}",
                    result.Errors
                        .Select(e => e.Description)
                        .Aggregate((a, b) => $"{a}\n{b}"));

                return Result<UserTokenMapped>.Failure(result.Errors.Select(e => e.Description));
            }

            user = (await _userManager.FindByNameAsync(user.UserName))!;

            var tokenRefresh = GenerateRefreshToken();

            user.TokenRefresh = tokenRefresh.Token;
            user.TokenRefreshExpires = tokenRefresh.Expires;

            var client = new Client
            {
                Blocked = false,
                DamageUnpaid = 0,
                DateLastLogin = DateTime.UtcNow,
                DateRegister = DateTime.UtcNow,
                UserId = user.Id
            };

            await _context.Clients.AddAsync(client);

            await _context.SaveChangesAsync();

            user = _context.Users
                .Where(u => u.UserName == model.UserName)
                .Include(u => u.Client)
                .First();

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var code = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));

            await _emailService.SendEmailAsync(
                user.Email!,
                "Confirm your email",
                $"""
                 Please confirm your account by <a href='
                 {HtmlEncoder.Default.Encode($"https://localhost:8088/api/auth/confirmEmail?id={user.Id}&code={code}")}
                 '>clicking here</a>.
                 """
            );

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
}
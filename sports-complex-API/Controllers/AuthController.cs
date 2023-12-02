using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User.View;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IValidator<RegisterRequest> _clientRegisterValidator;
    private readonly FrontendEndpointsConfiguration _configurationFrontendEndpoints;
    private readonly JwtConfiguration _configurationJwt;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly UserManager<User> _userManager;
    private readonly IValidator<LoginRequest> _userLoginValidator;

    public AuthController(
        IAuthService authService,
        IValidator<RegisterRequest> clientRegisterValidator,
        IOptions<FrontendEndpointsConfiguration> configurationFrontendEndpoints,
        IOptions<JwtConfiguration> configurationJwt,
        SportsContext context,
        IMapper mapper,
        UserManager<User> userManager,
        IValidator<LoginRequest> userLoginValidator
    )
    {
        _authService = authService;
        _clientRegisterValidator = clientRegisterValidator;
        _configurationFrontendEndpoints = configurationFrontendEndpoints.Value;
        _configurationJwt = configurationJwt.Value;
        _context = context;
        _mapper = mapper;
        _userManager = userManager;
        _userLoginValidator = userLoginValidator;
        _clientRegisterValidator = clientRegisterValidator;
    }

    [HttpPost("{id:int}/sendEmailConfirmation")]
    [Authorize(Roles = Role.Client + "," + Role.Administrator)]
    public async Task<IActionResult> SendEmailConfirmationAsync(int id)
    {
        var user = _context.Users.FirstOrDefault(u => u.Id == id);

        if (user is null)
        {
            return BadRequest(new Result
            {
                Message = "User was not found"
            });
        }

        await _authService.SendEmailConfirmationTokenAsync(user);

        return Ok();
    }

    [HttpGet("confirmEmail")]
    [EnableCors("AllowAllGet")]
    public async Task<IActionResult> ConfirmEmailAsync([FromQuery] string id, [FromQuery] string code)
    {
        var user = await _userManager.FindByIdAsync(id);

        if (user is null)
        {
            return BadRequest(new Result
            {
                Message = "User was not found"
            });
        }

        if (user.EmailConfirmed)
        {
            return Redirect(_configurationFrontendEndpoints.Home);
        }

        var token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(code));
        var result = await _userManager.ConfirmEmailAsync(user, token);

        if (!result.Succeeded)
        {
            return BadRequest(new Result
            {
                Message = "Confirmation failed, provided token is not valid"
            });
        }

        return Redirect(_configurationFrontendEndpoints.Logout);
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetUserFromRequestAsync()
    {
        var userName = HttpContext.User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (userName is null)
        {
            return BadRequest();
        }

        var user = await _context.Users
            .Where(u => u.UserName == userName)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync();

        if (user is null)
        {
            return BadRequest();
        }

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(user),
            User = _mapper.Map<UserView>(user)
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> LoginAsync([FromBody] LoginRequest model)
    {
        var result = await _userLoginValidator.ValidateAsync(model);

        if (!result.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = result.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var emailProvided = !String.IsNullOrWhiteSpace(model.Email);

        var user = _context.Users
            .Where(u => emailProvided ? u.Email == model.Email : u.UserName == model.UserName)
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefault();

        if (user is null || !await _userManager.CheckPasswordAsync(user, model.Password))
        {
            return BadRequest(new Result
            {
                Message = "Wrong credentials provided or user was not found"
            });
        }

        if (user.Client?.Blocked ?? false)
        {
            return Unauthorized(new Result
            {
                Message = "Your account is blocked"
            });
        }

        var resultLogin = await _authService.LoginAsync(user);

        if (!resultLogin.Success)
        {
            return BadRequest(resultLogin);
        }

        PutRefreshTokenToCookies(resultLogin.Value!);

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(user),
            User = _mapper.Map<UserView>(user)
        });
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> LogoutAsync()
    {
        var userName = HttpContext.User.FindFirstValue(ClaimTypes.NameIdentifier);
        var tokenRefresh = HttpContext.Request.Cookies[_configurationJwt.RefreshTokenId];

        if (userName is null || tokenRefresh is null)
        {
            return BadRequest();
        }

        var user = await _context.Users.FirstOrDefaultAsync(u => u.UserName == userName);

        if (user is null || user.TokenRefresh != tokenRefresh)
        {
            return BadRequest();
        }

        user.TokenRefresh = null;
        user.TokenRefreshExpires = null;

        await _context.SaveChangesAsync();

        Response.Cookies.Delete(_configurationJwt.RefreshTokenId);

        return Ok();
    }

    [HttpPost("refresh")]
    public async Task<IActionResult> RefreshTokenAsync()
    {
        var tokenJwt = HttpContext.Request.Headers["Authorization"]
            .ToString()
            .Substring("Bearer ".Length)
            .Trim();

        var handler = new JwtSecurityTokenHandler();
        var jsonToken = handler.ReadToken(tokenJwt);
        var userName = (jsonToken as JwtSecurityToken)?.Claims.First(c => c.Type == ClaimTypes.NameIdentifier).Value;
        var tokenRefresh = HttpContext.Request.Cookies[_configurationJwt.RefreshTokenId];

        if (userName is null || tokenRefresh is null)
        {
            return Unauthorized();
        }

        var result = await _authService.RefreshTokenAsync(tokenRefresh, userName);

        if (!result.Success)
        {
            return Unauthorized();
        }

        PutRefreshTokenToCookies(result.Value!.TokenRefresh);

        return Ok(_authService.GenerateJwtToken(result.Value!.User));
    }

    [HttpPost("register")]
    public async Task<IActionResult> RegisterAsync([FromBody] RegisterRequest model)
    {
        var resultValidate = await _clientRegisterValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var resultRegister = await _authService.RegisterAsync(model);

        if (!resultRegister.Success)
        {
            return BadRequest(resultRegister);
        }

        PutRefreshTokenToCookies(resultRegister.Value!.TokenRefresh);

        var user = resultRegister.Value!.User;

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(user),
            User = _mapper.Map<UserView>(user)
        });
    }

    private void PutRefreshTokenToCookies(TokenRefresh token)
    {
        Response.Cookies.Append(_configurationJwt.RefreshTokenId, token.Token!, new CookieOptions
        {
            Expires = token.Expires,
            HttpOnly = true,
            SameSite = SameSiteMode.Lax,
            Secure = true
        });
    }
}
using System.Security.Claims;
using System.Text;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IValidator<ClientRegister> _clientRegisterValidator;
    private readonly IConfiguration _configuration;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly UserManager<User> _userManager;
    private readonly IValidator<UserLogin> _userLoginValidator;
    private readonly IUserService _userService;

    public AuthController(
        IAuthService authService,
        IValidator<ClientRegister> clientRegisterValidator,
        IConfiguration configuration,
        SportsContext context,
        IMapper mapper,
        UserManager<User> userManager,
        IValidator<UserLogin> userLoginValidator,
        IUserService userService)
    {
        _authService = authService;
        _clientRegisterValidator = clientRegisterValidator;
        _configuration = configuration;
        _context = context;
        _mapper = mapper;
        _userManager = userManager;
        _userLoginValidator = userLoginValidator;
        _clientRegisterValidator = clientRegisterValidator;
        _userService = userService;
    }

    [HttpPost("confirmEmail")]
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
            return Ok();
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

        return Ok();
    }

    [HttpPost("login")]
    public async Task<IActionResult> LoginAsync([FromBody] UserLogin model)
    {
        if (model is null)
        {
            return BadRequest();
        }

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

        var tokenRefresh = new TokenRefresh
        {
            Expires = user.TokenRefreshExpires!.Value,
            Token = user.TokenRefresh!
        };

        if (tokenRefresh.Token == null || tokenRefresh.Expires == null || tokenRefresh.Expires < DateTime.Now)
        {
            tokenRefresh = _authService.GenerateRefreshToken();

            user.TokenRefresh = tokenRefresh.Token;
            user.TokenRefreshExpires = tokenRefresh.Expires;

            await _context.SaveChangesAsync();
        }

        PutRefreshTokenToCookies(tokenRefresh);

        var userMapped = _mapper.Map<UserView>(user);

        userMapped.Role = _userService.GetRole(user);

        return Ok(new AuthSuccess
        {
            TokenJwt = _authService.GenerateJwtToken(user),
            User = userMapped
        });
    }

    [Authorize]
    [HttpPost("refresh")]
    public async Task<IActionResult> RefreshTokenAsync()
    {
        var userName = HttpContext.User.FindFirstValue(ClaimTypes.NameIdentifier);
        var tokenRefresh = HttpContext.Request.Cookies[_configuration["Jwt:RefreshTokenId"]!];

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

        return Ok(new TokenJwt
        {
            Token = _authService.GenerateJwtToken(result.Value!.User)
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> RegisterAsync([FromBody] ClientRegister model)
    {
        if (model is null)
        {
            return BadRequest();
        }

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
        var userMapped = _mapper.Map<UserView>(user);

        userMapped.Role = _userService.GetRole(user);

        return Ok(new AuthSuccess
        {
            TokenJwt = _authService.GenerateJwtToken(user),
            User = userMapped
        });
    }

    private void PutRefreshTokenToCookies(TokenRefresh token)
    {
        Response.Cookies.Append(_configuration["Jwt:RefreshTokenId"]!, token.Token, new CookieOptions
        {
            HttpOnly = true,
            Expires = token.Expires
        });
    }
}
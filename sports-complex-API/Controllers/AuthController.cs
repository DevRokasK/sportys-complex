using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User.View;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly FrontendEndpointsConfiguration _configurationFrontendEndpoints;
    private readonly JwtConfiguration _configurationJwt;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public AuthController(
        IAuthService authService,
        IOptions<FrontendEndpointsConfiguration> configurationFrontendEndpoints,
        IOptions<JwtConfiguration> configurationJwt,
        IMapper mapper,
        IUserService userService
    )
    {
        _authService = authService;
        _configurationFrontendEndpoints = configurationFrontendEndpoints.Value;
        _configurationJwt = configurationJwt.Value;
        _mapper = mapper;
        _userService = userService;
    }

    [Authorize]
    [HttpPost("{id:int}/sendEmailConfirmation")]
    public async Task<IActionResult> SendEmailConfirmationAsync(int id)
    {
        var result = await _authService.SendEmailConfirmationTokenAsync(id);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok();
    }

    [HttpGet("confirmEmail")]
    [EnableCors("AllowAllGet")]
    public async Task<IActionResult> ConfirmEmailAsync([FromQuery] int id, [FromQuery] string code)
    {
        var result = await _authService.ConfirmEmailAsync(id, code);

        if (!result.Success)
        {
            return Redirect(_configurationFrontendEndpoints.Home);
        }

        return result.Value switch
        {
            EmailConfirmState.ConfirmedNow => Redirect(_configurationFrontendEndpoints.Logout),
            EmailConfirmState.ConfirmedBefore => Redirect(_configurationFrontendEndpoints.Home),
            _ => Redirect(_configurationFrontendEndpoints.Home)
        };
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

        var result = await _userService.GetByUserNameAsync(userName);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(result.Value!),
            User = _mapper.Map<UserView>(result.Value)
        });
    }

    [HttpPost("login")]
    public async Task<IActionResult> LoginAsync([FromBody] LoginRequest model)
    {
        var result = await _authService.LoginAsync(model);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        PutRefreshTokenToCookies(result.Value!.RefreshToken);

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(result.Value.User),
            User = _mapper.Map<UserView>(result.Value.User)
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

        var result = await _authService.LogoutAsync(userName, tokenRefresh);

        if (!result.Success)
        {
            return BadRequest();
        }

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
        var result = await _authService.RegisterAsync(model);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        PutRefreshTokenToCookies(result.Value!.TokenRefresh);

        var user = result.Value!.User;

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
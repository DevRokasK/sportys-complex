using System.Text;
using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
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
    private readonly IValidator<AdminRegister> _adminRegisterValidator;
    private readonly IAuthService _authService;
    private readonly IValidator<ClientRegister> _clientRegisterValidator;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly UserManager<User> _userManager;
    private readonly IValidator<UserLogin> _userLoginValidator;
    private readonly IUserService _userService;

    public AuthController(
        IValidator<AdminRegister> adminRegisterValidator,
        IAuthService authService,
        IValidator<ClientRegister> clientRegisterValidator,
        SportsContext context,
        IMapper mapper,
        UserManager<User> userManager,
        IValidator<UserLogin> userLoginValidator,
        IUserService userService)
    {
        _adminRegisterValidator = adminRegisterValidator;
        _authService = authService;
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

        var userMapped = _mapper.Map<UserView>(user);

        userMapped.Role = _userService.GetRole(user);

        return Ok(new AuthSuccess
        {
            Token = _authService.GenerateJwtToken(user),
            User = userMapped
        });
    }

    [HttpPost("registerClient")]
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

        var userMapped = _mapper.Map<UserView>(resultRegister.Value);

        userMapped.Role = _userService.GetRole(resultRegister.Value);

        return Ok(new AuthSuccess
        {
            Token = _authService.GenerateJwtToken(resultRegister.Value!),
            User = userMapped
        });
    }

    [HttpPost("registerAdmin")]
    [Authorize(Roles = Role.Administrator)]
    public async Task<IActionResult> RegisterAdminAsync([FromBody] AdminRegister model)
    {
        if (model is null)
        {
            return BadRequest();
        }

        var resultValidate = await _adminRegisterValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var resultRegister = await _authService.RegisterAdminAsync(model);

        if (!resultRegister.Success)
        {
            return BadRequest(resultRegister);
        }

        var userMapped = _mapper.Map<UserView>(resultRegister.Value);

        userMapped.Role = _userService.GetRole(resultRegister.Value);

        return Ok(new AuthSuccess
        {
            Token = _authService.GenerateJwtToken(resultRegister.Value!),
            User = userMapped
        });
    }
}
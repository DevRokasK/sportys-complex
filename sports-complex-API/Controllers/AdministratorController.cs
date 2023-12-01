using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/administrators")]
[Authorize(Roles = Role.Administrator)]
public class AdministratorController : ControllerBase
{
    private readonly IValidator<AdministratorCreateRequest> _adminCreateValidator;
    private readonly IAuthService _authService;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public AdministratorController(IValidator<AdministratorCreateRequest> adminCreateValidator,
        IAuthService authService, IMapper mapper, IUserService userService)
    {
        _adminCreateValidator = adminCreateValidator;
        _authService = authService;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsync([FromBody] AdministratorCreateRequest model)
    {
        var resultValidate = await _adminCreateValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var resultRegister = await _userService.CreateAdminAsync(model);

        if (!resultRegister.Success)
        {
            return BadRequest(resultRegister);
        }

        return Ok();
    }
}
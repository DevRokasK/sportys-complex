using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;
using sports_complex_DOMAIN.Models.User.View;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/users")]
[Authorize(Roles = Role.Administrator)]
public class UserController : ControllerBase
{
    private readonly JwtConfiguration _configuration;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public UserController(IOptions<JwtConfiguration> configuration, IMapper mapper, IUserService userService)
    {
        _configuration = configuration.Value;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsync([FromBody] UserCreateRequest model)
    {
        var result = await _userService.CreateUserAsync(model);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok(result.Value);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAsync(int id)
    {
        var result = await _userService.DeleteUserAsync(
            id,
            HttpContext.Request.Cookies[_configuration.RefreshTokenId] ?? ""
        );

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok(new Result
        {
            Message = "User deleted successfully"
        });
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> EditAsync(int id, [FromBody] UserEditRequest model)
    {
        var result = await _userService.EditUserAsync(id, model);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok();
    }

    [HttpGet]
    public async Task<IActionResult> GetAsync()
    {
        return Ok(
            (await _userService.GetAllAsync())
            .Select(u => _mapper.Map<UserView>(u))
            .ToList()
        );
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetAsync(int id)
    {
        var result = await _userService.GetByIdAsync(id);

        if (!result.Success)
        {
            return BadRequest(result);
        }

        return Ok(_mapper.Map<UserView>(result.Value));
    }
}
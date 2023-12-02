using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models;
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
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public UserController(IOptions<JwtConfiguration> configuration, SportsContext context, IMapper mapper, IUserService userService)
    {
        _configuration = configuration.Value;
        _context = context;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAsync(int id)
    {
        var user = await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null)
        {
            return NotFound(new Result
            {
                Message = "User not found"
            });
        }

        if (user.TokenRefresh == HttpContext.Request.Cookies[_configuration.RefreshTokenId])
        {
            return BadRequest(new Result
            {
                Message = "You cannot delete yourself"
            });
        }

        _context.Users.Remove(user);

        await _context.SaveChangesAsync();

        return Ok(new Result
        {
            Message = "User deleted successfully"
        });
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> EditAsync(int id, [FromBody] UserEditRequest model)
    {
        if (id != model.Id)
        {
            return BadRequest(new Result
            {
                Message = "User id mismatch"
            });
        }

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
            (await _context.Users
                .Include(u => u.Administrator)
                .Include(u => u.Client)
                .ToListAsync())
            .Select(u => _mapper.Map<UserView>(u))
            .ToList()
        );
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetAsync(int id)
    {
        var user = await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null)
        {
            return NotFound(new Result
            {
                Message = "User not found"
            });
        }

        return Ok(_mapper.Map<UserView>(user));
    }
}
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/users")]
[Authorize(Roles = "Administrator")]
public class UserController : ControllerBase
{
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public UserController(SportsContext context, IMapper mapper, IUserService userService)
    {
        _context = context;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAsync()
    {
        return Ok(
            (await _context.Users
                .Include(u => u.Administrator)
                .Include(u => u.Client)
                .ToListAsync())
            .Select(u =>
            {
                var userView = _mapper.Map<UserView>(u);

                userView.Role = _userService.GetRole(u);

                return userView;
            })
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

        var userView = _mapper.Map<UserView>(user);

        userView.Role = _userService.GetRole(user);

        return Ok(userView);
    }
}
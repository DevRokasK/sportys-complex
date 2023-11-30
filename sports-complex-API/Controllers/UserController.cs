using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/users")]
[Authorize(Roles = "Administrator")]
public class UserController : ControllerBase
{
    private readonly SportsContext _context;
    private readonly IMapper _mapper;

    public UserController(SportsContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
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
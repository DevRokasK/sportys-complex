using System.Security.Claims;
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

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAsync(int id)
    {
        var requesterUserName = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (requesterUserName is not null)
        {
            if (await _context.Users.Where(u => u.Id == id && u.UserName == requesterUserName).AnyAsync())
            {
                return BadRequest(new Result
                {
                    Message = "You cannot delete yourself"
                });
            }
        }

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

        _context.Users.Remove(user);

        await _context.SaveChangesAsync();

        return Ok(new Result
        {
            Message = "User deleted successfully"
        });
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> EditAsync(int id, [FromBody] UserView model)
    {
        if (id != model.Id)
        {
            return BadRequest(new Result
            {
                Message = "User id mismatch"
            });
        }

        var user = await _context.Users
            .Include(u => u.Administrator)
            .Include(u => u.Client)
            .FirstOrDefaultAsync(u => u.Id == model.Id);

        if (user == null)
        {
            return NotFound(new Result
            {
                Message = "User not found"
            });
        }

        if (model.UserName != user.UserName)
        {
            if (await _context.Users.AnyAsync(u => u.UserName == model.UserName))
            {
                return BadRequest(new Result
                {
                    Message = "Username already exists"
                });
            }
        }

        if (model.Email != user.Email)
        {
            if (await _context.Users.AnyAsync(u => u.Email == model.Email))
            {
                return BadRequest(new Result
                {
                    Message = "Email already exists"
                });
            }
        }

        _mapper.Map(model, user);

        // TODO: Find out why userId is reset to 0 for administrator and client
        // Mapper may be at fault for removing references
        if (user.Administrator != null)
        {
            user.Administrator.UserId = user.Id;
        }
        else if (user.Client != null)
        {
            user.Client.UserId = user.Id;
        }
        
        await _context.SaveChangesAsync();

        return Ok(new Result
        {
            Message = "User updated successfully"
        });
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
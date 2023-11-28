using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/users")]
[Authorize]
public class UserController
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
    [Authorize(Roles = Role.Administrator)]
    public async Task<IEnumerable<UserView>> GetAsync()
    {
        return (await _context.Users
                .Include(u => u.Administrator)
                .Include(u => u.Client)
                .ToListAsync())
            .Select(u =>
            {
                var userView = _mapper.Map<UserView>(u);

                userView.Role = _userService.GetRole(u);

                return userView;
            })
            .ToList();
    }
}
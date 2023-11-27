using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN.Entities;
using AppContext = sports_complex_DOMAIN.AppContext;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppContext _context;
    private readonly ILogger<AuthController> _logger;
    private readonly UserManager<User> _userManager;

    public AuthController(AppContext context, ILogger<AuthController> logger, UserManager<User> userManager)
    {
        _context = context;
        _logger = logger;
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<IEnumerable<User>> GetAsync()
    {
        return await _context.Users.ToListAsync();
    }

    [HttpPost]
    public async Task CreateAsync([FromBody] User user)
    {
        if (user is null)
        {
            await _userManager.CreateAsync(new User
            {
                UserName = "klaidoshka",
                Email = "klaidas@gmail.com",
                DateBirth = DateTime.Now - TimeSpan.FromDays(365 * 21),
                FirstName = "Klaidas",
                LastName = "Yep"
            });

            return;
        }

        await _context.Users.AddAsync(user);
    }
}
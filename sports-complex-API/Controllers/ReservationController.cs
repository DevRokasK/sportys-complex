using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Models.User.View;

namespace sports_complex_API.Controllers
{
    [Route("api/reservations")]
    [ApiController]
    public class ReservationController : ControllerBase
    {
        private readonly SportsContext _context;
        public ReservationController(SportsContext context)
        {
            _context = context;
        }


        [HttpGet]
        public async Task<IActionResult> GetAsync()
        {
            return Ok(
                (await _context.Reservations.ToListAsync())
                .ToList()
            );
        }

        /*[HttpGet]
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
        }*/
    }
}

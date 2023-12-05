using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;

namespace sports_complex_API.Controllers
{
    [Route("api/revies")]
    [ApiController]
    public class ReviewController : ControllerBase
    {
        private readonly SportsContext _context;

        public ReviewController(SportsContext context)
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
    }
}

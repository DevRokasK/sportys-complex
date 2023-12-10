using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Services;
using sports_complex_SERVICES.Services;

namespace sports_complex_API.Controllers
{
    [Route("api/reviews")]
    [ApiController]
    public class ReviewController : ControllerBase
    {
        private readonly SportsContext _context;
        private readonly IReviewService _reviewService;

        public ReviewController(SportsContext context, IReviewService reviewService)
        {
            _context = context;
            _reviewService = reviewService;
        }


        [HttpGet]
        public async Task<IActionResult> GetAsync()
        {
            return Ok(
                (await _context.Reviews.ToListAsync())
                .ToList()
            );
        }

        [HttpPost]
        public async Task<IActionResult> CreateAsync([FromBody] Review review)
        {
            var creationResult = await _reviewService.CreateReviewAsync(review);

            if (!creationResult.Success)
            {
                return BadRequest(creationResult);
            }

            return Ok();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteAsync(int id)
        {
            var review = await _context.Reviews
                .FirstOrDefaultAsync(r => r.id == id);

            if (review == null)
            {
                return NotFound();
            }

            _context.Reviews.Remove(review);

            await _context.SaveChangesAsync();

            return Ok(new Result
            {
                Message = "User deleted successfully"
            });
        }
    }
}

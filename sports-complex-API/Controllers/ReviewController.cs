using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Review;
using sports_complex_DOMAIN.Services;
using sports_complex_SERVICES.Services;

namespace sports_complex_API.Controllers
{
    [ApiController]
    [Route("api/reviews")]
    public class ReviewController : ControllerBase
    {
        private readonly SportsContext _context;
        private readonly IReviewService _reviewService;

        public ReviewController(SportsContext context, IReviewService reviewService)
        {
            _context = context;
            _reviewService = reviewService;
        }


        [HttpGet("{roomId:int}")]
        public async Task<IActionResult> GetAsync(int roomId)
        {
            try
            {
                var reviews = await _context.Reviews
                    .Where(r => r.RoomId == roomId)
                    .ToListAsync();

                return Ok(reviews);
            }
            catch (Exception)
            {
                return StatusCode(500, "Internal Server Error");
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateAsync([FromBody] ReviewCreate review)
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
                .FirstOrDefaultAsync(r => r.Id == id);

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

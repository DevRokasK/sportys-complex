using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;

namespace sports_complex_API.Controllers
{
    [ApiController]
    [Route("api/activities")] // Use a consistent plural form in the route
    public class ActivityController : ControllerBase
    {
        private readonly SportsContext _dbContext;

        public ActivityController(SportsContext dbContext)
        {
            _dbContext = dbContext;
        }

        // GET: api/activities
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Activity>>> GetActivities()
        {
            var activities = await _dbContext.Activities.ToListAsync();
            return Ok(activities);
        }

        // GET: api/activities/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Activity>> GetActivity(int id)
        {
            var activity = await _dbContext.Activities.FindAsync(id);

            if (activity == null)
            {
                return NotFound();
            }

            return Ok(activity);
        }

        // POST: api/activities
        [HttpPost]
        public async Task<ActionResult<Activity>> PostActivity(Activity activity)
        {
            _dbContext.Activities.Add(activity);
            await _dbContext.SaveChangesAsync();

            return CreatedAtAction(nameof(GetActivity), new { id = activity.Id }, activity);
        }

        // PUT: api/activities/5
        /*[HttpPut("{id}")]
        public async Task<IActionResult> PutActivity(int id, Activity activity)
        {
            if (id != activity.Id)
            {
                return BadRequest();
            }

            _dbContext.Entry(activity).State = EntityState.Modified;

            try
            {
                await _dbContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_dbContext.ActivityExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }
        */
        // DELETE: api/activities/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivity(int id)
        {
            var activity = await _dbContext.Activities.FindAsync(id);
            if (activity == null)
            {
                return NotFound();
            }

            _dbContext.Activities.Remove(activity);
            await _dbContext.SaveChangesAsync();

            return NoContent();
        }
    }
}

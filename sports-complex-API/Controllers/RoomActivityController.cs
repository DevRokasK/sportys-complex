using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;

namespace sports_complex_API.Controllers
{
    [ApiController]
    [Route("api/roomactivities")]
    public class RoomActivityController : ControllerBase
    {
        private readonly SportsContext _dbContext;

        public RoomActivityController(SportsContext dbContext)
        {
            _dbContext = dbContext;
        }

        // GET: api/roomactivities
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RoomActivity>>> GetRoomActivities()
        {
            var roomActivities = await _dbContext.RoomActivities.ToListAsync();
            return Ok(roomActivities);
        }

        // GET: api/roomactivities/5
        [HttpGet("{id}")]
        public async Task<ActionResult<RoomActivity>> GetRoomActivity(int id)
        {
            var roomActivity = await _dbContext.RoomActivities.FindAsync(id);

            if (roomActivity == null)
            {
                return NotFound();
            }

            return Ok(roomActivity);
        }

        // POST: api/roomactivities
        [HttpPost]
        public async Task<ActionResult<RoomActivity>> PostRoomActivity(RoomActivity roomActivity)
        {
            _dbContext.RoomActivities.Add(roomActivity);
            await _dbContext.SaveChangesAsync();

            return CreatedAtAction(nameof(GetRoomActivity), new { id = roomActivity.Id }, roomActivity);
        }

        // PUT: api/roomactivities/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutRoomActivity(int id, RoomActivity roomActivity)
        {
            var roomActivityExists = _dbContext.RoomActivities.Find(id);
            if (id != roomActivity.Id)
            {
                return BadRequest();
            }

            _dbContext.Entry(roomActivity).State = EntityState.Modified;

            try
            {
                await _dbContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (roomActivityExists == null)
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

        // DELETE: api/roomactivities/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRoomActivity(int id)
        {
            var roomActivity = await _dbContext.RoomActivities.FindAsync(id);
            if (roomActivity == null)
            {
                return NotFound();
            }

            _dbContext.RoomActivities.Remove(roomActivity);
            await _dbContext.SaveChangesAsync();

            return NoContent();
        }
    }
}

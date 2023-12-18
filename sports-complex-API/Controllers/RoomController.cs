using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.Create;
using sports_complex_DOMAIN.Models.Room.Edit;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/rooms")]
[Authorize(Roles = Role.Administrator)]
public class RoomController : ControllerBase
{
    /*
     * Careful! Bad practices below :)
     */

    private readonly SportsContext _context;
    private readonly IMapper _mapper;

    public RoomController(SportsContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] RoomCreateRequest model)
    {
        var room = _mapper.Map<Room>(model);

        await _context.Rooms.AddAsync(room);

        await _context.SaveChangesAsync();

        return Ok(room.Id);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Edit(int id, [FromBody] RoomEditRequest model)
    {
        var room = await _context.Rooms
            .Where(r => r.Id == id)
            .Include(r => r.Activities)
            .ThenInclude(ra => ra.Activity)
            .FirstOrDefaultAsync();

        if (room == null)
        {
            return NotFound("Room was not found");
        }

        _mapper.Map(model, room);

        await _context.SaveChangesAsync();

        return Ok();
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> Get()
    {
        return Ok(
            (await _context.Rooms
                .Include(r => r.Activities)
                .ThenInclude(ra => ra.Activity)
                .Include(r => r.ReservedActivities)
                .Include(r => r.Reports)
                .Include(r => r.Reviews)
                .ToListAsync())
            .Select(r => _mapper.Map<RoomView>(r))
            .ToList()
        );
    }

    [HttpGet("{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetRoomById(int id)
    {
        var room = await _context.Rooms
            .Where(r => r.Id == id)
            .Include(r => r.Activities)
            .ThenInclude(ra => ra.Activity)
            .Include(r => r.ReservedActivities)
            .Include(r => r.Reports)
            .Include(r => r.Reviews)
            .FirstOrDefaultAsync();

        if (room == null)
        {
            return NotFound("Room was not found");
        }

        return Ok(_mapper.Map<RoomView>(room));
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRoom(int id)
    {
        var room = await _context.Rooms.FindAsync(id);

        if (room == null)
        {
            return NotFound("Room was not found");
        }

        _context.Rooms.Remove(room);

        await _context.SaveChangesAsync();

        return Ok();
    }
}
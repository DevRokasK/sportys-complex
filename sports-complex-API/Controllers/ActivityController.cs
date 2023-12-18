using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/activities")]
public class ActivityController : ControllerBase
{
    /*
     * Careful! Bad practices below :)
     */

    private readonly SportsContext _context;
    private readonly IMapper _mapper;

    public ActivityController(SportsContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    [HttpPost]
    public async Task<ActionResult<Activity>> Create(Activity activity)
    {
        if (await _context.Activities.AnyAsync(a =>
                String.Equals(a.Name, activity.Name, StringComparison.OrdinalIgnoreCase)))
        {
            return BadRequest("Activity with this name already exists");
        }

        await _context.Activities.AddAsync(activity);

        await _context.SaveChangesAsync();

        return Ok();
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Activity>>> Get()
    {
        return Ok(
            (await _context.Activities.ToListAsync())
            .Select(a => _mapper.Map<ActivityView>(a))
            .ToList()
        );
    }
}
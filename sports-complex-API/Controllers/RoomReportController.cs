using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/rooms/reports")]
[Authorize(Roles = Role.Administrator)]
public class RoomReportController : ControllerBase
{
    /*
     * Careful! Bad practices below :)
     */

    private readonly SportsContext _context;
    private readonly IMapper _mapper;

    public RoomReportController(SportsContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    [HttpGet("{roomId}&{activityId}/{dateStart}&{dateEnd}")]
    public async Task<IActionResult> Get(int roomId, int activityId, DateTime dateStart, DateTime dateEnd)
    {
        if (activityId == 0)
        {
            return BadRequest("Activity was not found");
        }

        var room = await _context.Rooms
            .Where(r => r.Id == roomId)
            .Include(r => r.Activities)
            .ThenInclude(a => a.Activity)
            .FirstOrDefaultAsync();

        if (room == null)
        {
            return NotFound("Room was not found");
        }

        var report = await _context.RoomReports
            .Where(r =>
                r.RoomId == roomId &&
                r.ActivityId == activityId &&
                r.StartDate >= dateStart &&
                r.EndDate <= dateEnd
            )
            .FirstOrDefaultAsync();

        if (report is not null)
        {
            return Ok(_mapper.Map<RoomReportView>(report));
        }

        var reservedRoomsCount = (await _context.Reservations
                .Include(r => r.Activites)
                .ThenInclude(ra => ra.Activity)
                .Where(r => r.Start >= dateStart && r.End <= dateEnd)
                .ToListAsync())
            .Where(r =>
                r.Activites.Any(ra =>
                    ra.Activity.ActivityId == activityId &&
                    room.Activities.Any(a => a.ActivityId == ra.Activity.ActivityId)
                ))
            .SelectMany(r =>
                r.Activites.Select(_ => new
                {
                    r.RoomId
                }))
            .GroupBy(r => r)
            .ToDictionary(
                r => r.Key.RoomId,
                r => r.Count()
            );

        var selectionsRoom = reservedRoomsCount.TryGetValue(roomId, out var selections) ? selections : 0;
        var selectionsMin = reservedRoomsCount.Any() ? reservedRoomsCount.Values.Min() : 0;
        var selectionsMax = reservedRoomsCount.Any() ? reservedRoomsCount.Values.Max() : 0;

        var boundarySize = (selectionsMax - selectionsMin) / 3;
        var boundaryLow = selectionsMin + boundarySize;
        var boundaryMid = selectionsMin + 2 * boundarySize;

        var selectability = selectionsRoom switch
        {
            _ when selectionsRoom > boundaryMid => Selectability.High,
            _ when selectionsRoom > boundaryLow => Selectability.Medium,
            _ => Selectability.Low
        };

        var reviews = await _context.Reviews
            .Where(r => r.RoomId == roomId && r.Date >= dateStart && r.Date <= dateEnd)
            .ToListAsync();

        var reviewAverage = reviews.Any() ? reviews.Average(r => r.Score) : 0;

        // Session is 2 hours
        // Day can contain 7 sessions (14 hours)
        // 10PM - 8AM is a no-work time (10 hours)
        var busyness = selectionsRoom / 7;

        report = new RoomReport
        {
            RoomId = roomId,
            StartDate = dateStart,
            EndDate = dateEnd,
            Selectability = selectability,
            AverageReview = reviewAverage,
            Busyness = busyness,
            ActivityId = activityId
        };

        if (dateStart.Day == 1 && DateTime.DaysInMonth(dateEnd.Year, dateEnd.Month) == dateEnd.Day)
        {
            await _context.RoomReports.AddAsync(report);

            await _context.SaveChangesAsync();
        }

        return Ok(_mapper.Map<RoomReportView>(report));
    }
}
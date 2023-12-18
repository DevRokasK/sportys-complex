using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/room-reports")]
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

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        return Ok(
            await _context.RoomReports
                .Select(r => _mapper.Map<RoomReportView>(r))
                .ToListAsync()
        );
    }

    [HttpGet("{roomId}")]
    public async Task<IActionResult> Get(int roomId)
    {
        return Ok(
            await _context.RoomReports
                .Where(r => r.RoomId == roomId)
                .Select(r => _mapper.Map<RoomReportView>(r))
                .ToListAsync()
        );
    }

    [HttpGet("{roomId}/{dateStart}/{dateEnd}")]
    public async Task<IActionResult> Get(int roomId, DateTime dateStart, DateTime dateEnd)
    {
        var reports = await _context.RoomReports
            .Where(r => r.RoomId == roomId && r.StartDate >= dateStart && r.EndDate <= dateEnd)
            .Select(r => _mapper.Map<RoomReportView>(r))
            .ToListAsync();

        if (!reports.Any())
        {
            var reviewAverage = (await _context.Reviews
                .Where(r => r.RoomId == roomId && r.Date >= dateStart && r.Date <= dateEnd)
                .ToListAsync()).Average(r => r.Score);
        }

        return Ok(reports);
    }
}
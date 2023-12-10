// RoomController.cs
using Microsoft.AspNetCore.Mvc;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.Create;

[ApiController]
[Route("api/rooms")]
public class RoomsController : ControllerBase
{
    private readonly SportsContext _dbContext; // Replace with your actual DbContext

    public RoomsController(SportsContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpPost]
    public IActionResult CreateRoom([FromBody] RoomCreateRequest roomCreateRequest)
    {
        var newRoom = new Room
        {
            Name = roomCreateRequest.RoomName,
            PictureUrl = roomCreateRequest.Picture,
            Address = roomCreateRequest.Address,
            MaxClients = roomCreateRequest.MaxClients,
            PersonPrice = roomCreateRequest.HourlyRate,
            Description = roomCreateRequest.Description
        };

        _dbContext.Rooms.Add(newRoom);
        _dbContext.SaveChanges();

        return Ok("Room created successfully");
    }

    [HttpPut("{id}")]
    public IActionResult UpdateRoom(int id, [FromBody] RoomCreateRequest roomCreateRequest)
    {
        var existingRoom = _dbContext.Rooms.Find(id);
        if (existingRoom == null)
        {
            return NotFound("Room not found");
        }
        existingRoom.Name = roomCreateRequest.RoomName;
        existingRoom.PictureUrl = roomCreateRequest.Picture;
        existingRoom.Address = roomCreateRequest.Address;
        existingRoom.MaxClients = roomCreateRequest.MaxClients;
        existingRoom.PersonPrice = roomCreateRequest.HourlyRate;
        existingRoom.Description = roomCreateRequest.Description;

        _dbContext.SaveChanges();
        return Ok("Room updated successfully");
    }

    [HttpGet]
    public IActionResult GetAllRooms()
    {
        var rooms = _dbContext.Rooms.ToList();
        return Ok(rooms);
    }

    [HttpGet("{id}")]
    public IActionResult GetRoomById(int id)
    {
        var room = _dbContext.Rooms.Find(id);
        if (room == null)
        {
            return NotFound("Room not found");
        }
        return Ok(room);
    }

    [HttpGet("search")]
    public IActionResult SearchRooms([FromQuery] string keyword)
    {
        var matchingRooms = _dbContext.Rooms
            .Where(room => room.Name.Contains(keyword) || room.Description.Contains(keyword))
            .ToList();

        return Ok(matchingRooms);
    }
}

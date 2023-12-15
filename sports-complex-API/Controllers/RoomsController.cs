// RoomController.cs
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Room.Create;
using sports_complex_DOMAIN.Models.Room.Edit;
using sports_complex_DOMAIN.Models.Room.View;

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
            Name = roomCreateRequest.Name,
            PictureUrl = roomCreateRequest.PictureUrl,
            Address = roomCreateRequest.Address,
            MaxClients = roomCreateRequest.MaxClients,
            PersonPrice = roomCreateRequest.PersonPrice,
            Description = roomCreateRequest.Description
        };

        _dbContext.Rooms.Add(newRoom);
        _dbContext.SaveChanges();

        return Ok("Room created successfully");
    }

    [HttpPut("{id}")]
    public IActionResult UpdateRoom(int id, [FromBody] RoomEditRequest roomEditRequest)
    {
        var existingRoom = _dbContext.Rooms.Find(id);
        if (existingRoom == null)
        {
            return NotFound("Room not found");
        }
        existingRoom.Name = roomEditRequest.RoomName;
        existingRoom.PictureUrl = roomEditRequest.Picture;
        existingRoom.Address = roomEditRequest.Address;
        existingRoom.MaxClients = roomEditRequest.MaxClients;
        existingRoom.PersonPrice = roomEditRequest.HourlyRate;
        existingRoom.Description = roomEditRequest.Description;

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
    public IActionResult GetRoomById(int id, [FromBody] RoomViewRequest roomViewRequest)
    {

        var existingRoom = _dbContext.Rooms.Find(id);
        existingRoom.Name = roomViewRequest.RoomName;
        existingRoom.PictureUrl = roomViewRequest.Picture;
        existingRoom.Address = roomViewRequest.Address;
        existingRoom.MaxClients = roomViewRequest.MaxClients;
        existingRoom.PersonPrice = roomViewRequest.HourlyRate;
        existingRoom.Description = roomViewRequest.Description;
        if (existingRoom == null)
        {
            return NotFound("Room not found");
        }
        return Ok(existingRoom);
    }

    [HttpGet("search")]
    public IActionResult SearchRooms([FromQuery] string keyword)
    {
        var matchingRooms = _dbContext.Rooms
            .Where(room => room.Name.Contains(keyword) || room.Description.Contains(keyword))
            .ToList();

        return Ok(matchingRooms);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteRoom(int id)
    {
        var room = _dbContext.Rooms.Find(id);
        if (room == null)
        {
            return NotFound("Room not found");
        }

        _dbContext.Rooms.Remove(room);
        _dbContext.SaveChanges();

        return Ok(new Result
        {
            Message = "Room deleted successfully"
        });
    }
}

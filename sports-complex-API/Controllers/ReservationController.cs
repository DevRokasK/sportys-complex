using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Reserv;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.View;
using sports_complex_SERVICES.Validators.Auth;
using System.Diagnostics;

namespace sports_complex_API.Controllers
{
    [Route("api/reservations")]
    [ApiController]
    public class ReservationController : ControllerBase
    {
        private readonly SportsContext _context;
        private readonly IMapper _mapper;
        public ReservationController(SportsContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }


        [HttpGet]
        public async Task<IActionResult> GetReservations()
        {
            var reservations = _mapper.Map<List<ReservationClean>>(_context.Reservations.ToList());
            return Ok(reservations);
        }

        [HttpGet("{userId:int}")]
        public async Task<IActionResult> GetUserReservations(int userId)
        {
            var reservations = _mapper.Map<List<ReservationClean>>(_context.Reservations.Where(r => r.UserId == userId).ToList());
            return Ok(reservations);
        }

        [HttpPost]
        public async Task<IActionResult> CreateReservation(ReservationCreate model)
        {
            var fullModel = _mapper.Map<Reservation>(model);
            _context.Add(fullModel);
            var saved = _context.SaveChanges();
            if (saved > 0) return Ok();
            else return StatusCode(500);
        }

        [HttpDelete("{reservId}")]
        public async Task<IActionResult> DeleteReservation(int reservId)
        {
            if(!_context.Reservations.Any(r => r.Id == reservId))
            {
                return StatusCode(500, "Reservations does not exist");
            }

            var reservToDelete = _context.Reservations.Where(r => r.Id == reservId).FirstOrDefault();

            _context.Remove(reservToDelete);

            var saved = _context.SaveChanges();
            if (saved > 0) return NoContent();
            else return StatusCode(500);
        }

    }
}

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
        public async Task<IActionResult> GetAsync()
        {
            return Ok(
                (await _context.Reservations.ToListAsync())
                .ToList()
            );
        }

        [HttpPost]
        public async Task<IActionResult> CreateAsync(ReservationCreate model)
        {
            /*var validationResult = await _clientCreateValidator.ValidateAsync(model);

            if (!validationResult.IsValid)
            {
                return BadRequest(new Result
                {
                    Messages = validationResult.Errors
                        .Select(e => e.ErrorMessage)
                        .ToList()
                });
            }

            var registrationResult = await _userService.CreateClientAsync(model);

            if (!registrationResult.Success)
            {
                return BadRequest(registrationResult);
            }
            */

            //Console.WriteLine(model);

            var fullModel = _mapper.Map<Reservation>(model);
            _context.Add(fullModel);
            var saved = _context.SaveChanges();
            if (saved > 0) return Ok();
            else return StatusCode(500);
        }

        /*[HttpGet]
        public async Task<IActionResult> GetAsync()
        {
            return Ok(
                (await _context.Users
                    .Include(u => u.Administrator)
                    .Include(u => u.Client)
                    .ToListAsync())
                .Select(u => _mapper.Map<UserView>(u))
                .ToList()
            );
        }*/
    }
}

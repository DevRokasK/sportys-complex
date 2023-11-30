using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/clients")]
[Authorize(Roles = Role.Administrator)]
public class ClientController : ControllerBase
{
    private readonly IValidator<ClientView> _clientViewValidator;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public ClientController(IValidator<ClientView> clientViewValidator, SportsContext context, IMapper mapper,
        IUserService userService)
    {
        _clientViewValidator = clientViewValidator;
        _context = context;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAsync(int id)
    {
        var client = await _context.Clients
            .Where(c => c.Id == id)
            .Include(c => c.User)
            .FirstOrDefaultAsync();

        if (client == null)
        {
            return NotFound(new Result
            {
                Message = "Client not found"
            });
        }

        _context.Clients.Remove(client);
        _context.Users.Remove(client.User);

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            return BadRequest(new Result
            {
                Message = "Error has occurred while deleting a client"
            });
        }

        return Ok();
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> EditAsync(int id, [FromBody] ClientView model)
    {
        if (id != model.Id)
        {
            return BadRequest(new Result
            {
                Message = "Client id mismatch"
            });
        }

        var resultValidate = await _clientViewValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var client = await _context.Clients
            .Where(u => u.Id == id)
            .Include(u => u.User)
            .FirstOrDefaultAsync();

        if (client == null)
        {
            return NotFound(new Result
            {
                Message = "Client not found"
            });
        }

        _mapper.Map(model, client);

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            return BadRequest(new Result
            {
                Message = "Error has occurred while editing a client"
            });
        }

        return Ok();
    }

    [HttpGet]
    public async Task<IActionResult> GetAsync()
    {
        return Ok(
            (await _context.Clients
                .Include(u => u.User)
                .ToListAsync())
            .Select(c =>
            {
                var clientView = _mapper.Map<ClientView>(c);

                clientView.User.Role = _userService.GetRole(c.User);

                return clientView;
            })
            .ToList()
        );
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetAsync(int id)
    {
        var client = await _context.Clients
            .Where(c => c.Id == id)
            .Include(u => u.User)
            .FirstOrDefaultAsync();

        if (client == null)
        {
            return NotFound(new Result
            {
                Message = "Client not found"
            });
        }

        var clientView = _mapper.Map<ClientView>(client);

        clientView.User.Role = _userService.GetRole(client.User);

        return Ok(clientView);
    }
}
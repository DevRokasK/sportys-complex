using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/administrators")]
[Authorize(Roles = Role.Administrator)]
public class AdministratorController : ControllerBase
{
    private readonly IValidator<AdministratorCreateRequest> _adminCreateValidator;
    private readonly IValidator<AdministratorView> _adminViewValidator;
    private readonly IAuthService _authService;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;

    public AdministratorController(IValidator<AdministratorCreateRequest> adminCreateValidator,
        IValidator<AdministratorView> adminViewValidator, IAuthService authService,
        SportsContext context, IMapper mapper)
    {
        _adminCreateValidator = adminCreateValidator;
        _adminViewValidator = adminViewValidator;
        _authService = authService;
        _context = context;
        _mapper = mapper;
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsync([FromBody] AdministratorCreateRequest model)
    {
        if (model is null)
        {
            return BadRequest();
        }

        var resultValidate = await _adminCreateValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var resultRegister = await _authService.RegisterAdminAsync(model);

        if (!resultRegister.Success)
        {
            return BadRequest(resultRegister);
        }

        return Ok(new AuthSuccessResponse
        {
            TokenJwt = _authService.GenerateJwtToken(resultRegister.Value!),
            User = _mapper.Map<UserView>(resultRegister.Value)
        });
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAsync(int id)
    {
        var administrator = await _context.Administrators
            .Where(a => a.Id == id)
            .Include(a => a.User)
            .FirstOrDefaultAsync();

        if (administrator == null)
        {
            return NotFound(new Result
            {
                Message = "Administrator not found"
            });
        }

        _context.Administrators.Remove(administrator);
        _context.Users.Remove(administrator.User);

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            return BadRequest(new Result
            {
                Message = "Error has occurred while deleting an administrator"
            });
        }

        return Ok();
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> EditAsync(int id, [FromBody] AdministratorView model)
    {
        if (id != model.Id)
        {
            return BadRequest(new Result
            {
                Message = "Administrator id mismatch"
            });
        }

        var resultValidate = await _adminViewValidator.ValidateAsync(model);

        if (!resultValidate.IsValid)
        {
            return BadRequest(new Result
            {
                Messages = resultValidate.Errors
                    .Select(e => e.ErrorMessage)
                    .ToList()
            });
        }

        var administrator = await _context.Administrators
            .Where(u => u.Id == id)
            .Include(u => u.User)
            .FirstOrDefaultAsync();

        if (administrator == null)
        {
            return NotFound(new Result
            {
                Message = "Administrator not found"
            });
        }

        _mapper.Map(model, administrator);

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            return BadRequest(new Result
            {
                Message = "Error has occurred while editing an administrator"
            });
        }

        return Ok();
    }

    [HttpGet]
    public async Task<IActionResult> GetAsync()
    {
        return Ok(
            (await _context.Administrators
                .Include(a => a.User)
                .ToListAsync())
            .Select(a => _mapper.Map<AdministratorView>(a))
            .ToList()
        );
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetAsync(int id)
    {
        var administrator = await _context.Administrators
            .Include(a => a.User)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (administrator == null)
        {
            return NotFound(new Result
            {
                Message = "Administrator not found"
            });
        }

        return Ok(_mapper.Map<AdministratorView>(administrator));
    }
}
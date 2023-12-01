using AutoMapper;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Constants;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Services;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/clients")]
[Authorize(Roles = Role.Administrator)]
public class ClientController : ControllerBase
{
    private readonly IValidator<ClientCreateRequest> _clientCreateValidator;
    private readonly SportsContext _context;
    private readonly IMapper _mapper;
    private readonly IUserService _userService;

    public ClientController(IValidator<ClientCreateRequest> clientCreateValidator, SportsContext context,
        IMapper mapper, IUserService userService)
    {
        _clientCreateValidator = clientCreateValidator;
        _context = context;
        _mapper = mapper;
        _userService = userService;
    }

    [HttpPost]
    public async Task<IActionResult> CreateAsync([FromBody] ClientCreateRequest model)
    {
        var validationResult = await _clientCreateValidator.ValidateAsync(model);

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

        return Ok();
    }
}
using Microsoft.AspNetCore.Mvc;

namespace sports_complex_API.Controllers;

[ApiController]
[Route("/api/auth")]
public class AuthController : ControllerBase
{
    private readonly ILogger<AuthController> _logger;

    public AuthController(ILogger<AuthController> logger)
    {
        _logger = logger;
    }

    [HttpGet]
    public Object Get()
    {
        return new
        {
            Message = "Success",
            Status = 200
        };
    }
}
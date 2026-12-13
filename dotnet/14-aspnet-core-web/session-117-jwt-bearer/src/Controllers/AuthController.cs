using JwtBearer117.Services;
using Microsoft.AspNetCore.Mvc;

namespace JwtBearer117.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly JwtService _jwtService;
    public AuthController(JwtService jwtService) => _jwtService = jwtService;

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        // In real app: validate credentials against database
        if (request.Email != "admin@clinic.com" || request.Password != "password123")
            return Unauthorized(new { message = "Invalid credentials" });

        var roles = request.Email == "admin@clinic.com" ? new[] { "Admin", "Doctor" } : new[] { "User" };
        var token = _jwtService.GenerateToken("user-1", request.Email, roles);

        return Ok(new { token, expiresIn = 7200 });
    }
}

public class LoginRequest
{
    public string Email { get; set; } = "";
    public string Password { get; set; } = "";
}

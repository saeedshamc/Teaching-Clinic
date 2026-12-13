using ApiSecurityApp.Security;
using Microsoft.AspNetCore.Mvc;

namespace ApiSecurityApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SecureController : ControllerBase
{
    private readonly IApiKeyValidator _apiKeyValidator;
    private readonly ITokenBlacklist _tokenBlacklist;

    public SecureController(IApiKeyValidator apiKeyValidator, ITokenBlacklist tokenBlacklist)
    {
        _apiKeyValidator = apiKeyValidator;
        _tokenBlacklist = tokenBlacklist;
    }

    [HttpGet("data")]
    public IActionResult GetData([FromHeader(Name = "X-API-Key")] string? apiKey)
    {
        if (!_apiKeyValidator.IsValid(apiKey))
            return Unauthorized(new { error = "Invalid or missing API key" });

        return Ok(new { data = "Sensitive data", timestamp = DateTime.UtcNow });
    }

    [HttpPost("revoke-token")]
    public IActionResult RevokeToken([FromBody] RevokeRequest request)
    {
        _tokenBlacklist.Revoke(request.Token);
        return Ok(new { message = "Token revoked" });
    }

    [HttpGet("check-token")]
    public IActionResult CheckToken([FromQuery] string token)
    {
        var isRevoked = _tokenBlacklist.IsRevoked(token);
        return Ok(new { token, isRevoked });
    }
}

public class RevokeRequest
{
    public string Token { get; set; } = "";
}

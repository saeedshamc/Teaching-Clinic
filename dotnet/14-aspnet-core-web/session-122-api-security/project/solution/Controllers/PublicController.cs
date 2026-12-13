using Microsoft.AspNetCore.Mvc;

namespace ApiSecurityApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PublicController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { message = "This is a public endpoint" });
}

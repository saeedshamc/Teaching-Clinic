using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JwtBearer117.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]  // All endpoints require auth
public class PatientsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() =>
        Ok(new[] { new { id = 1, name = "Patient A" }, new { id = 2, name = "Patient B" } });

    [HttpGet("{id}")]
    public IActionResult GetById(int id) =>
        Ok(new { id, name = $"Patient {id}" });

    [HttpPost]
    [Authorize(Roles = "Doctor,Admin")]  // Only doctors/admins
    public IActionResult Create([FromBody] object patient) =>
        Ok(new { message = "Patient created" });
}

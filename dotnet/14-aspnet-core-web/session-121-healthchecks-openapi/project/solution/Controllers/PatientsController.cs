using Microsoft.AspNetCore.Mvc;

namespace HealthOpenAPIApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() =>
        Ok(new[] { new { id = 1, name = "Patient A" }, new { id = 2, name = "Patient B" } });

    [HttpGet("{id}")]
    public IActionResult GetById(int id) =>
        Ok(new { id, name = $"Patient {id}" });
}

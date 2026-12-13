using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthPoliciesApp.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]  // All endpoints require authentication
public class PatientsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(new[] { "Patient A", "Patient B" });

    [HttpGet("adult")]
    [Authorize(Policy = "AdultOnly")]
    public IActionResult GetAdults() => Ok(new[] { "Adult Patient A", "Adult Patient B" });

    [HttpGet("doctor-view")]
    [Authorize(Roles = "Doctor")]
    public IActionResult DoctorView() => Ok("Doctor dashboard data");

    [HttpPost]
    [Authorize(Policy = "CanEditPatients")]
    public IActionResult Create([FromBody] object patient) =>
        Ok(new { message = "Patient created" });
}

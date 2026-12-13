using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;

namespace WebApiVersioning111.Controllers;

[ApiController]
[Route("api/v{version:apiVersion}/[controller]")]
[ApiVersion(1.0)]
[ApiVersion(2.0)]
public class PatientsController : ControllerBase
{
    // v1 response
    [HttpGet]
    [MapToApiVersion(1.0)]
    public IActionResult GetV1() => Ok(new { version = "1.0", patients = new[] { "Patient A" } });

    // v2 response — richer model
    [HttpGet]
    [MapToApiVersion(2.0)]
    public IActionResult GetV2() => Ok(new
    {
        version = "2.0",
        patients = new[] { new { id = 1, name = "Patient A", age = 35 } },
        total = 1
    });

    [HttpGet("{id}")]
    [MapToApiVersion(1.0)]
    [MapToApiVersion(2.0)]
    public IActionResult GetById(int id) =>
        Ok(new { id, version = "both" });
}

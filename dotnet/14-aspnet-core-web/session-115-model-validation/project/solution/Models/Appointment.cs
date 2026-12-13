using System.ComponentModel.DataAnnotations;

namespace ValidationApp.Models;

public class Appointment
{
    [Required]
    public int PatientId { get; set; }

    [Required]
    public DateTime Date { get; set; }

    [Range(1, 8, ErrorMessage = "Duration must be 1-8 hours")]
    public int DurationHours { get; set; }

    [Required]
    [StringLength(500, ErrorMessage = "Notes max 500 characters")]
    public string Notes { get; set; } = "";
}

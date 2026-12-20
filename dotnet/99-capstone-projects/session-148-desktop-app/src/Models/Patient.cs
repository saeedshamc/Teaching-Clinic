namespace ClinicDesktop148.Models;

public class Patient
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string Diagnosis { get; set; } = string.Empty;

    public override string ToString() => $"{Name} ({Age}) — {Diagnosis}";
}

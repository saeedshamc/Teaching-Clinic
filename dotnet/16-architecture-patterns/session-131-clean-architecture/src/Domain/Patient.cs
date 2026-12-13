namespace CleanArch131.Domain;

public class Patient
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public string? Email { get; set; }

    public bool IsValid() => !string.IsNullOrWhiteSpace(Name) && Age >= 0 && Age <= 150;
}

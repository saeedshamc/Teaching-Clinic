# جلسه ۱۱۵ — Model Validation

## اهداف یادگیری
- DataAnnotations validation
- [Required], [StringLength], [Range], [EmailAddress], etc.
- ModelState validation
- Custom validation attributes
- IValidatableObject
- Validation در Minimal APIs و Controllers

## پیش‌نیازها
- جلسهٔ ۱۱۴

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. DataAnnotations

```csharp
public class Patient
{
    [Required(ErrorMessage = "Name is required")]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = "";

    [EmailAddress(ErrorMessage = "Invalid email")]
    public string Email { get; set; } = "";

    [Range(0, 150, ErrorMessage = "Age must be 0-150")]
    public int Age { get; set; }

    [Phone]
    public string? Phone { get; set; }

    [RegularExpression(@"^\d{4}-\d{2}-\d{2}$")]
    public string? BirthDate { get; set; }
}
```

## ۲. Built-in Validation Attributes

| Attribute | Purpose |
|---|---|
| `[Required]` | Not null/empty |
| `[StringLength(max, MinimumLength)]` | String length |
| `[Range(min, max)]` | Numeric range |
| `[EmailAddress]` | Email format |
| `[Phone]` | Phone format |
| `[Url]` | URL format |
| `[RegularExpression]` | Regex pattern |
| `[Compare]` | Compare two properties |
| `[CreditCard]` | Credit card format |

## ۳. ModelState Validation

```csharp
// In controller
[HttpPost]
public IActionResult Create(Patient patient)
{
    if (!ModelState.IsValid)
        return BadRequest(ModelState);
    // ...
}
```

## ۴. Custom Validation Attribute

```csharp
public class MinimumAgeAttribute : ValidationAttribute
{
    private readonly int _minAge;
    public MinimumAgeAttribute(int minAge) => _minAge = minAge;

    protected override ValidationResult? IsValid(object? value,
        ValidationContext context)
    {
        if (value is DateTime birthDate)
        {
            var age = DateTime.Today.Year - birthDate.Year;
            if (birthDate.Date > DateTime.Today.AddYears(-age)) age--;
            if (age < _minAge)
                return new ValidationResult($"Must be at least {_minAge} years old");
        }
        return ValidationResult.Success;
    }
}

// Usage
[MinimumAge(18)]
public DateTime BirthDate { get; set; }
```

## ۵. IValidatableObject

```csharp
public class Appointment : IValidatableObject
{
    public DateTime Date { get; set; }
    public int DurationHours { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext context)
    {
        if (Date < DateTime.Today)
            yield return new ValidationResult("Date cannot be in the past",
                new[] { nameof(Date) });

        if (DurationHours > 8)
            yield return new ValidationResult("Duration too long",
                new[] { nameof(DurationHours) });
    }
}
```

## ۶. Validation در Minimal APIs

```csharp
app.MapPost("/api/patients", (Patient patient) =>
{
    // automatic validation if using [FromBody] with validation
    return Results.Created("/api/patients", patient);
});

// Or manual validation
app.MapPost("/api/patients", (Patient patient) =>
{
    var results = new List<ValidationResult>();
    var isValid = Validator.TryValidateObject(patient,
        new ValidationContext(patient), results, true);

    if (!isValid)
        return Results.ValidationProblem(results
            .GroupBy(r => r.MemberNames.First())
            .ToDictionary(g => g.Key, g => g.Select(r => r.ErrorMessage!).ToArray()));

    return Results.Created("/api/patients", patient);
});
```

## ۷. FluentValidation (Alternative)

```csharp
public class PatientValidator : AbstractValidator<Patient>
{
    public PatientValidator()
    {
        RuleFor(p => p.Name).NotEmpty().Length(2, 100);
        RuleFor(p => p.Email).NotEmpty().EmailAddress();
        RuleFor(p => p.Age).InclusiveBetween(0, 150);
    }
}
```

## ۸. Best Practices

- DataAnnotations برای simple validation
- Custom attributes برای domain rules
- IValidatableObject برای cross-property validation
- FluentValidation برای complex rules
- Always check ModelState.IsValid

## ۹. پروژهٔ این جلسه

- Patient model با validation attributes
- Custom validation attribute
- IValidatableObject example
- Minimal API با validation

## جمع‌بندی
- DataAnnotations = declarative validation
- ModelState.IsValid check
- Custom attributes برای domain rules
- IValidatableObject برای complex validation
- جلسهٔ بعد: Identity Authentication

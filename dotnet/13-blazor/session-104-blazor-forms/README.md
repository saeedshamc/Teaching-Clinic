# جلسه ۱۰۴ — Forms و Validation در Blazor

## اهداف یادگیری
- EditForm component
- DataAnnotations validation
- InputText, InputNumber, InputSelect, InputCheckbox, InputRadioGroup
- ValidationMessage و ValidationSummary
- Custom validation
- Form handling patterns

## پیش‌نیازها
- جلسهٔ ۱۰۳

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. EditForm

```razor
<EditForm Model="model" OnValidSubmit="HandleSubmit">
    <DataAnnotationsValidator />
    <ValidationSummary />
    <!-- inputs -->
    <button type="submit">Submit</button>
</EditForm>
```

## ۲. Input Components

| Component | Type |
|---|---|
| `InputText` | string |
| `InputTextArea` | string (multi-line) |
| `InputNumber` | int, decimal, double |
| `InputSelect` | enum, string |
| `InputCheckbox` | bool |
| `InputRadioGroup` | enum, bool |
| `InputDate` | DateTime |
| `InputFile` | file upload |

## ۳. Data Annotations

```csharp
public class ContactModel
{
    [Required(ErrorMessage = "Name is required")]
    [StringLength(50, MinimumLength = 2)]
    public string Name { get; set; } = "";

    [Required]
    [EmailAddress(ErrorMessage = "Invalid email")]
    public string Email { get; set; } = "";

    [Range(18, 120)]
    public int Age { get; set; }

    [RegularExpression(@"^[a-zA-Z0-9_]+$")]
    public string Username { get; set; } = "";

    [Url]
    public string? Website { get; set; }
}
```

## ۴. Validation Components

```razor
<DataAnnotationsValidator />          <!-- enables validation -->
<ValidationSummary />                  <!-- all errors -->
<ValidationMessage For="() => model.Name" />  <!-- field-specific -->
```

## ۵. @bind-Value

```razor
<InputText @bind-Value="model.Name" />
```

Two-way binding — value sync خودکار.

## ۶. Form Events

```razor
<EditForm OnValidSubmit="HandleValid"
          OnInvalidSubmit="HandleInvalid"
          OnSubmit="HandleAny">
```

| Event | Trigger |
|---|---|
| `OnValidSubmit` | Validation pass |
| `OnInvalidSubmit` | Validation fail |
| `OnSubmit` | Any submit |

## ۷. Custom Validation

```csharp
public class CustomValidationAttribute : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext context)
    {
        if (value is string s && s.Contains("admin"))
            return new ValidationResult("Cannot use 'admin'");
        return ValidationResult.Success;
    }
}
```

## ۸. Example: Complete Form

```razor
<EditForm Model="contact" OnValidSubmit="Submit">
    <DataAnnotationsValidator />
    <ValidationSummary />
    <InputText @bind-Value="contact.Name" />
    <ValidationMessage For="() => contact.Name" />
    <InputText @bind-Value="contact.Email" />
    <ValidationMessage For="() => contact.Email" />
    <button type="submit">Send</button>
</EditForm>
```

## ۹. Best Practices

- DataAnnotations برای standard validation
- Custom attributes برای complex rules
- ValidationSummary برای overview
- ValidationMessage برای field-level
- `FormName` برای multiple forms per page
- Anti-forgery token خودکار در Blazor forms

## ۱۰. پروژهٔ این جلسه

- Contact form با کامل validation
- Survey با radio/checkbox
- Profile edit با regex/url validation

## جمع‌بندی
- EditForm + DataAnnotations = easy validation
- Input components برای typed binding
- ValidationMessage برای UX
- Custom attributes برای complex rules
- جلسهٔ بعد: JS Interop

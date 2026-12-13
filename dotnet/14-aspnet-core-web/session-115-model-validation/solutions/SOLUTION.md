# پاسخ تمرین‌های جلسه ۱۱۵

1. Attributes برای declarative validation روی properties
2. Required = not null؛ StringLength = length constraint
3. Check if all validation passed — false if any errors
4. `[Required]`, `[EmailAddress]`, `[Range]`, `[Phone]` on properties
5. Inherit `ValidationAttribute`, override `IsValid()`
6. Implement `IValidatableObject.Validate()` returning `IEnumerable<ValidationResult>`

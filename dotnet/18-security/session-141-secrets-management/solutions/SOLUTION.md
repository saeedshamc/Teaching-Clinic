# راه‌حل تمرین‌های جلسهٔ ۱۴۱

## آسان
```bash
dotnet user-secrets set "Jwt:SigningKey" "my-dev-key"
dotnet run
# Jwt:SigningKey: SET (10 chars)
```
`export Jwt__Issuer="env-issuer" && dotnet run` → issuer از env var می‌آید.

## متوسط
`appsettings.Staging.json` با `Jwt:Issuer: "clinic-api-staging"` → `DOTNET_ENVIRONMENT=Staging dotnet run`.

```csharp
public static class ConfigExtensions {
    public static string GetRequiredSecret(this IConfiguration c, string key) =>
        c[key] ?? throw new InvalidOperationException($"Missing required secret: {key}");
}
```

## سخت
```csharp
builder.Configuration.AddAzureKeyVault(
    new Uri("https://myvault.vault.azure.net/"), new DefaultAzureCredential());
```
SecretsValidator:
```csharp
var required = new[] { "Jwt:SigningKey", "ConnectionStrings:Default" };
var missing = required.Where(k => string.IsNullOrEmpty(config[k])).ToList();
if (missing.Any()) throw new InvalidOperationException($"Missing secrets: {string.Join(", ", missing)}");
```

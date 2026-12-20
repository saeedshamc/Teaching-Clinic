# جلسهٔ ۱۴۱ — مدیریت Secrets در .NET

## اهداف یادگیری
- چرا secrets نباید در repo باشند
- لایه‌های IConfiguration: appsettings → user-secrets → env vars → Key Vault
- User Secrets برای development
- Azure Key Vault برای production
- الگوی «هرگز secret را log نکن»

## پیش‌نیازها
- جلسهٔ ۱۴۰ (Security)
- IConfiguration basics

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — مشکل

```json
// appsettings.json — هرگز این کار را نکنید!
{ "Jwt": { "SigningKey": "super-secret-key-in-repo" } }
```

هر کسی که repo را ببیند (یا history قدیمی را) کلید را دارد → همهٔ tokenها جعل می‌شوند.

## مبحث ۲ — لایه‌های Configuration

```csharp
var config = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")                          // public config
    .AddJsonFile($"appsettings.{env}.json", optional: true)   // env-specific public
    .AddUserSecrets<Program>(optional: true)                   // dev secrets (خارج از repo)
    .AddEnvironmentVariables()                                // production secrets
    .AddAzureKeyVault(...)                                    // production secrets cloud
    .Build();
```

ترتیب مهم است — **بعدی‌ها روی قبلی‌ها override می‌کنند**.

## مبحث ۳ — User Secrets (Development)

```bash
dotnet user-secrets init              # یک‌بار — UserSecretsId در csproj
dotnet user-secrets set "Jwt:SigningKey" "dev-key-123"
dotnet user-secrets list              # لیست (مقادیر را نشان می‌دهد — مراقب)
```

ذخیره در: `%APPDATA%/Microsoft/UserSecrets/{id}/secrets.json` — خارج از repo.

## مبحث ۴ — Environment Variables (Production)

```bash
# Linux/macOS
export Jwt__SigningKey="prod-key"
# Windows
set Jwt__SigningKey=prod-key
```

`:` با `__` (double underscore) نمایش داده می‌شود چون `:` در env var مجاز نیست.

## مبحث ۵ — Azure Key Vault

```csharp
builder.Configuration.AddAzureKeyVault(
    new Uri("https://myvault.vault.azure.net/"),
    new DefaultAzureCredential());
```

- secrets در Key Vault با access policy / RBAC
- `DefaultAzureCredential` در local از `az login` استفاده می‌کند، در Azure از managed identity

## مبحث ۶ — Best Practices

- **هرگز secret را log نکن** — حتی masked
- `appsettings.json` فقط non-secret config
- rotation plan: Key Vault versioning
- secrets در CI: GitHub Secrets → env vars در workflow
- `.gitignore` برای `secrets.json`، `*.pfx`، `appsettings.*.local.json`

## اشتباهات رایج
- commit کردن `appsettings.Production.json` با secret
- `Console.WriteLine(config["password"])` در debug
- user-secrets در production (فقط dev)
- env var name با `:` به‌جای `__`

## جمع‌بندی

`src/Program.cs` لایه‌های configuration را نشان می‌دهد و فقط presence را print می‌کند نه مقدار. `dotnet build` موفق.

**جلسهٔ بعدی:** session-142 — OWASP برای .NET

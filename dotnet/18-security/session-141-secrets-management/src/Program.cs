// Secrets management: layered configuration with user-secrets for dev,
// environment variables for production, Key Vault for cloud.
using Microsoft.Extensions.Configuration;

var config = new ConfigurationBuilder()
    .SetBasePath(AppContext.BaseDirectory)
    .AddJsonFile("appsettings.json", optional: true)
    .AddJsonFile($"appsettings.{Environment.GetEnvironmentVariable("DOTNET_ENVIRONMENT") ?? "Production"}.json", optional: true)
    .AddUserSecrets<Program>(optional: true)          // dev only — stored outside repo
    .AddEnvironmentVariables()                        // production secrets via env vars
    .Build();

// NEVER log secret values — only whether they exist
void PrintSecret(string key)
{
    var value = config[key];
    Console.WriteLine($"{key}: {(value is null ? "MISSING" : "SET (" + value.Length + " chars)")}");
}

PrintSecret("ConnectionStrings:Default");
PrintSecret("Jwt:Issuer");
PrintSecret("Jwt:SigningKey");      // expected from user-secrets or env var
PrintSecret("AzureAd:ClientSecret"); // expected from Key Vault / env var

Console.WriteLine("\nTo set a dev secret:");
Console.WriteLine("  dotnet user-secrets set \"Jwt:SigningKey\" \"your-dev-key-here\"");
Console.WriteLine("Env var equivalent: JWT__SigningKey (double underscore = colon)");

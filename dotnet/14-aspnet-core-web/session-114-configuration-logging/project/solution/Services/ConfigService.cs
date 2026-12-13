namespace ConfigLoggingApp.Services;

public interface IConfigService
{
    string AppName { get; }
    string? ConnectionString { get; }
    int MaxRetries { get; }
    Dictionary<string, bool> FeatureFlags { get; }
}

public class ConfigService : IConfigService
{
    private readonly IConfiguration _config;
    public ConfigService(IConfiguration config) => _config = config;

    public string AppName => _config["App:Name"] ?? "Unknown";
    public string? ConnectionString => _config.GetConnectionString("DefaultConnection");
    public int MaxRetries => _config.GetValue<int>("App:MaxRetries", 3);

    public Dictionary<string, bool> FeatureFlags =>
        _config.GetSection("FeatureFlags")
            .GetChildren()
            .ToDictionary(x => x.Key, x => x.Value == "true");
}

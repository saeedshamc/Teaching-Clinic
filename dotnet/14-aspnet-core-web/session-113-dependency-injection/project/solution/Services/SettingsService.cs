using Microsoft.Extensions.Options;

namespace DiDemo.Services;

public class AppSettings
{
    public string Name { get; set; } = "MyApp";
    public int MaxItems { get; set; } = 100;
}

public interface ISettingsService
{
    string Name { get; }
    int MaxItems { get; }
}

public class SettingsService : ISettingsService
{
    private readonly AppSettings _settings;
    public SettingsService(IOptions<AppSettings> options) => _settings = options.Value;
    public string Name => _settings.Name;
    public int MaxItems => _settings.MaxItems;
}

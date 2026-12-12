// پاسخ پروژهٔ جلسه ۳۷
using System.Text.Json;

public class AppSettings
{
    public string Theme { get; set; } = "light";
    public string Language { get; set; } = "fa";
    public bool Notifications { get; set; } = true;
    public DateTime? LastLogin { get; set; }
}

public class SettingsService
{
    private readonly string _path;
    private static readonly JsonSerializerOptions _opts = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public SettingsService(string path) => _path = path;

    public AppSettings Load()
    {
        if (!File.Exists(_path)) return new AppSettings();
        return JsonSerializer.Deserialize<AppSettings>(File.ReadAllText(_path), _opts) ?? new AppSettings();
    }

    public void Save(AppSettings settings) =>
        File.WriteAllText(_path, JsonSerializer.Serialize(settings, _opts));
}

var svc = new SettingsService(Path.Combine(Path.GetTempPath(), "settings.json"));
var s = svc.Load();
Console.WriteLine($"Loaded: {s.Theme}, {s.Language}");
s.Theme = "dark";
s.LastLogin = DateTime.Now;
svc.Save(s);

var s2 = svc.Load();
Console.WriteLine($"After save: {s2.Theme}, LastLogin={s2.LastLogin:HH:mm}");

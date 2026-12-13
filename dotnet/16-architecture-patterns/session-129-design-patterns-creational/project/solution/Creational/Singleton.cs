namespace Patterns129.Creational;

public class AppConfig
{
    private static AppConfig? _instance;
    private static readonly object _lock = new();

    public string DatabaseConnection { get; set; } = "Server=localhost;Database=AppDb";
    public int MaxConnections { get; set; } = 100;
    public bool EnableLogging { get; set; } = true;

    private AppConfig() { }

    public static AppConfig Instance
    {
        get
        {
            if (_instance == null)
            {
                lock (_lock)
                {
                    _instance ??= new AppConfig();
                }
            }
            return _instance;
        }
    }
}

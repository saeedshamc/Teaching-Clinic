namespace DiDemo.Services;

public interface IConfiguredService { string GetConfig(); }
public class ConfiguredService : IConfiguredService
{
    private readonly string _name;
    public ConfiguredService(string name) => _name = name;
    public string GetConfig() => $"Service configured as: {_name}";
}

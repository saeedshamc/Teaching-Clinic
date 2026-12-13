namespace StateApp.Services;
public class ThemeState
{
    public string CurrentTheme { get; private set; } = "light";
    public event Action? OnChange;
    public void SetTheme(string theme)
    {
        CurrentTheme = theme;
        OnChange?.Invoke();
    }
}

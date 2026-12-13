using Microsoft.UI.Xaml;
namespace Session94.WinUI;
public partial class App : MauiWinUIApplication
{
    public App() { this.InitializeComponent(); }
    protected override MauiApp CreateMauiApp() => MauiProgram.CreateMauiApp();
}

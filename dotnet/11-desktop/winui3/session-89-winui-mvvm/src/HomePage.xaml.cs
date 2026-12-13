using CommunityToolkit.Mvvm.ComponentModel;
using Microsoft.UI.Xaml.Controls;
namespace Session89;
public partial class HomeViewModel : ObservableObject
{
    [ObservableProperty]
    private string _welcomeMessage = "Welcome to WinUI 3!";

    [CommunityToolkit.Mvvm.Input.RelayCommand]
    private void Click() => WelcomeMessage = "Button clicked!";
}
public sealed partial class HomePage : Page
{
    public HomePage()
    {
        InitializeComponent();
        DataContext = new HomeViewModel();
    }
}

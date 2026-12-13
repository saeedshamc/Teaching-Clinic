using System.Windows;
using System.Windows.Controls;
using System.Windows.Controls;
using System.Windows.Navigation;
namespace Session86;
public partial class HomePage : Page
{
    public HomePage() { InitializeComponent(); }
    private void GoSettings(object sender, RoutedEventArgs e)
    {
        NavigationService?.Navigate(new SettingsPage());
    }
}

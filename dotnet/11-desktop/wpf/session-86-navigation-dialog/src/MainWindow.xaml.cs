using System.Windows;
using System.Windows.Controls;
namespace Session86;
public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        MainFrame.Navigate(new HomePage());
    }

    private void NavHome(object sender, RoutedEventArgs e) => MainFrame.Navigate(new HomePage());
    private void NavSettings(object sender, RoutedEventArgs e) => MainFrame.Navigate(new SettingsPage());
    private void NavAbout(object sender, RoutedEventArgs e) => MainFrame.Navigate(new AboutPage());
}

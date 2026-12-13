using System.Windows;
namespace ShopApp;
public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        MainFrame.Navigate(new HomePage());
    }
    private void NavHome(object sender, RoutedEventArgs e) => MainFrame.Navigate(new HomePage());
    private void NavProducts(object sender, RoutedEventArgs e) => MainFrame.Navigate(new ProductsPage());
    private void NavSettings(object sender, RoutedEventArgs e) => MainFrame.Navigate(new SettingsPage());
}

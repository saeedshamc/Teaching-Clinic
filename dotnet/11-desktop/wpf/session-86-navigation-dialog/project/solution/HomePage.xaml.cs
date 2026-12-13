using System.Windows;
namespace ShopApp;
public partial class HomePage : Page
{
    public HomePage() { InitializeComponent(); }
    private void GoProducts(object sender, RoutedEventArgs e) => NavigationService?.Navigate(new ProductsPage());
}

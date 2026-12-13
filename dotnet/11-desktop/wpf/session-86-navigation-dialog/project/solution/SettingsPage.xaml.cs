using System.Windows;
namespace ShopApp;
public partial class SettingsPage : Page
{
    public SettingsPage() { InitializeComponent(); }
    private void Save_Click(object sender, RoutedEventArgs e) => MessageBox.Show("Saved!");
}

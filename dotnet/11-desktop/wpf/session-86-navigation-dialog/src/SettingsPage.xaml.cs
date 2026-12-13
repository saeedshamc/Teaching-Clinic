using System.Windows;
using System.Windows.Controls;
namespace Session86;
public partial class SettingsPage : Page
{
    public SettingsPage() { InitializeComponent(); }
    private void Save_Click(object sender, RoutedEventArgs e)
    {
        MessageBox.Show("Settings saved!");
    }
}

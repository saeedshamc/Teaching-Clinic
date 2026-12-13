using System.Windows;
using System.Windows.Controls;
namespace Session81;
public partial class MainWindow : Window
{
    public MainWindow() { InitializeComponent(); }

    private void BtnAdd_Click(object sender, RoutedEventArgs e)
    {
        var name = txtName.Text;
        var category = (cmbCategory.SelectedItem as ComboBoxItem)?.Content?.ToString() ?? "Unknown";
        if (!string.IsNullOrWhiteSpace(name))
        {
            lstItems.Items.Add($"{name} ({category})");
            txtName.Clear();
            lblStatus.Text = $"Added: {name}";
        }
    }
}

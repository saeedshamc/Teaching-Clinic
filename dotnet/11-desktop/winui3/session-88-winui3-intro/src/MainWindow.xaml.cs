using Microsoft.UI.Xaml;

namespace Session88;

public sealed partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
    }

    private void Button_Click(object sender, RoutedEventArgs e)
    {
        lblResult.Text = $"Clicked at {DateTime.Now:HH:mm:ss}";
    }
}

using System.Windows;
using System.Diagnostics;
namespace PerfApp;
public partial class MainWindow : Window
{
    public MainWindow() { InitializeComponent(); }

    private async void LoadData(object sender, RoutedEventArgs e)
    {
        lblStatus.Text = "Loading...";
        var sw = Stopwatch.StartNew();
        var data = await Task.Run(() =>
            Enumerable.Range(1, 10000).Select(i => new { Id = i, Name = $"Item {i}", Value = i * 2 }).ToList());
        grid.ItemsSource = data;
        sw.Stop();
        lblStatus.Text = $"Loaded {data.Count} items in {sw.ElapsedMilliseconds}ms";
    }

    private void ClearData(object sender, RoutedEventArgs e)
    {
        grid.ItemsSource = null;
        lblStatus.Text = "Cleared";
    }
}

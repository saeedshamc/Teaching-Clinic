using System.Windows;
using System.Diagnostics;
namespace Session87;
public partial class MainWindow : Window
{
    public MainWindow() { InitializeComponent(); }

    private async void RunBenchmark(object sender, RoutedEventArgs e)
    {
        var sw = Stopwatch.StartNew();
        await Task.Delay(100);   // simulate work
        sw.Stop();
        MessageBox.Show($"Operation completed in {sw.ElapsedMilliseconds}ms");
    }
}

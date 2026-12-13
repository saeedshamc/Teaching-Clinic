using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
namespace Session89;
public sealed partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        ContentFrame.Navigate(typeof(HomePage));
    }

    private void NavView_SelectionChanged(NavigationView sender, NavigationViewSelectionChangedEventArgs args)
    {
        if (args.SelectedItem is NavigationViewItem item && item.Tag is string page)
        {
            var type = typeof(MainWindow).Assembly.GetType($"Session89.{page}");
            if (type != null) ContentFrame.Navigate(type);
        }
    }
}

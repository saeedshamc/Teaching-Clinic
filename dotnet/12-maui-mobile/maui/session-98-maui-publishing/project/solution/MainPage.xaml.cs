using CommunityToolkit.Mvvm.ComponentModel;
namespace PublishApp;
public partial class MainViewModel : ObservableObject
{
    [ObservableProperty] private string _versionInfo = "";
    public MainViewModel()
        => VersionInfo = $"App Version: {AppInfo.Current.VersionString} ({AppInfo.Current.BuildString})";
}
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        BindingContext = new MainViewModel();
    }
}

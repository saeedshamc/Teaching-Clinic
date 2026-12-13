using CommunityToolkit.Mvvm.ComponentModel;
namespace Session96;
public partial class MainViewModel : ObservableObject
{
    [ObservableProperty] private string _deviceText = "";
    [ObservableProperty] private string _batteryText = "";
    [ObservableProperty] private string _networkText = "";
    public MainViewModel()
    {
        DeviceText = $"Device: {DeviceInfo.Current.Manufacturer} {DeviceInfo.Current.Model}\nOS: {DeviceInfo.Current.VersionString}\nPlatform: {DeviceInfo.Current.Platform}";
        BatteryText = $"Battery: {Battery.Default.ChargeLevel:P0}";
        NetworkText = $"Network: {Connectivity.Current.NetworkAccess}";
        Battery.Default.BatteryInfoChanged += (s, e) => BatteryText = $"Battery: {e.ChargeLevel:P0}";
    }
}
public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        BindingContext = new MainViewModel();
    }
    private async void OnLocation(object sender, EventArgs e)
    {
        try
        {
            var status = await Permissions.CheckStatusAsync<Permissions.LocationWhenInUse>();
            if (status != PermissionStatus.Granted)
                status = await Permissions.RequestAsync<Permissions.LocationWhenInUse>();
            if (status == PermissionStatus.Granted)
            {
                var loc = await Geolocation.GetLocationAsync(new GeolocationRequest(GeolocationAccuracy.Medium));
                lblLocation.Text = $"Location: {loc?.Latitude:F4}, {loc?.Longitude:F4}";
            }
            else lblLocation.Text = "Location permission denied";
        }
        catch (Exception ex) { lblLocation.Text = $"Error: {ex.Message}"; }
    }
    private async void OnBrowser(object sender, EventArgs e)
        => await Browser.OpenAsync("https://learn.microsoft.com/dotnet/maui/");
    private async void OnShare(object sender, EventArgs e)
        => await Share.Default.RequestAsync(new ShareTextRequest { Text = "Check out .NET MAUI!", Title = "Share" });
    private void OnConnectivity(object sender, EventArgs e)
        => lblStatus.Text = $"Internet: {Connectivity.Current.NetworkAccess}";
}

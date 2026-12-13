namespace Session91;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void OnGetInfoClicked(object sender, EventArgs e)
    {
        lblInfo.Text = $"Device: {DeviceInfo.Current.Model}\nOS: {DeviceInfo.Current.VersionString}\nPlatform: {DeviceInfo.Current.Platform}";
    }
}

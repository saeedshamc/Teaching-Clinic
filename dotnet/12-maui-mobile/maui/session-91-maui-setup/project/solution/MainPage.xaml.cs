namespace HelloMaui;
public partial class MainPage : ContentPage
{
    public MainPage() { InitializeComponent(); }
    private void OnInfo(object sender, EventArgs e)
    {
        lblDevice.Text = $"{DeviceInfo.Current.Manufacturer} {DeviceInfo.Current.Model}";
    }
    private async void OnDetails(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("DetailsPage");
}

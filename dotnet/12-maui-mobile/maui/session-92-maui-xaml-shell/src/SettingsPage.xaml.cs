namespace Session92;
public partial class SettingsPage : ContentPage
{
    public SettingsPage() { InitializeComponent(); }
    private async void OnSave(object sender, EventArgs e)
        => await DisplayAlert("Saved", "Settings saved!", "OK");
}

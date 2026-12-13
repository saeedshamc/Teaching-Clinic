namespace Session92;
public partial class HomePage : ContentPage
{
    public HomePage() { InitializeComponent(); }
    private async void OnGoSettings(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("//SettingsPage");
}

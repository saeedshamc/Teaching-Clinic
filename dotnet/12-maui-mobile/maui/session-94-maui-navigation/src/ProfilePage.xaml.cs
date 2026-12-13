namespace Session94;
public partial class ProfilePage : ContentPage
{
    public ProfilePage() { InitializeComponent(); }
    private async void OnSave(object sender, EventArgs e)
        => await DisplayAlert("Saved", $"Profile: {txtName.Text}", "OK");
}

namespace NavApp;
public partial class HomePage : ContentPage
{
    public HomePage() { InitializeComponent(); }
    private async void OnAbout(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("AboutPage");
}

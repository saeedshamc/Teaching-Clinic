namespace HelloMaui;
public partial class DetailsPage : ContentPage
{
    public DetailsPage() { InitializeComponent(); }
    private async void OnBack(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("..");
}

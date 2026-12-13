using Xamarin.Forms;
namespace Session99;
public partial class MainPage : ContentPage
{
    public MainPage() { InitializeComponent(); }
    private async void OnNavigate(object sender, EventArgs e)
        => await Navigation.PushAsync(new DetailPage());
}

using Xamarin.Forms;
namespace Session99;
public partial class DetailPage : ContentPage
{
    public DetailPage() { InitializeComponent(); }
    private async void OnBack(object sender, EventArgs e)
        => await Navigation.PopAsync();
}

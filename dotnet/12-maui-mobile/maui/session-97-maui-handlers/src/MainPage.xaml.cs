namespace Session97;
public partial class MainPage : ContentPage
{
    public MainPage() { InitializeComponent(); }
    private void OnShadow(object sender, EventArgs e)
        => lblResult.Text = "Handler mapping: Border → native view with custom properties";
}

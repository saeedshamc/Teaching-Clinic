namespace Session94;
public partial class HomePage : ContentPage
{
    public HomePage() { InitializeComponent(); }
    private Task Go(string route) => Shell.Current.GoToAsync(route);
    private void OnProducts(object s, EventArgs e) => Go("ProductsPage");
    private void OnOrders(object s, EventArgs e) => Go("OrdersPage");
    private void OnProfile(object s, EventArgs e) => Go("//ProfilePage");
    private void OnSettings(object s, EventArgs e) => Go("SettingsPage");
}

namespace ShopNav;
public partial class HomePage : ContentPage
{
    public HomePage() { InitializeComponent(); }
    private void OnProducts(object s, EventArgs e) => Shell.Current.GoToAsync("ProductsPage");
    private void OnOrders(object s, EventArgs e) => Shell.Current.GoToAsync("OrdersPage");
}

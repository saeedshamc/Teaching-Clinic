namespace ShopNav;
public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();
        Routing.RegisterRoute("ProductDetailPage", typeof(ProductDetailPage));
    }
}

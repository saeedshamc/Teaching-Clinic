namespace Session94;
public partial class AppShell : Shell
{
    public AppShell()
    {
        InitializeComponent();
        Routing.RegisterRoute("ProductDetailPage", typeof(ProductDetailPage));
    }
}

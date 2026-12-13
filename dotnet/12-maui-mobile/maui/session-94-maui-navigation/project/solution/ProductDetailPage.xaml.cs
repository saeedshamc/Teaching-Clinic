namespace ShopNav;
[QueryProperty(nameof(ItemId), "id")]
public partial class ProductDetailPage : ContentPage
{
    private static readonly Dictionary<int, (string Name, decimal Price)> _products = new()
    {
        [1] = ("Wireless Headphones", 79.99m),
        [2] = ("Smart Watch", 199.99m),
        [3] = ("Laptop Stand", 49.99m),
        [4] = ("USB-C Hub", 39.99m),
    };
    public string ItemId { get; set; } = "";
    public ProductDetailPage() { InitializeComponent(); }
    protected override void OnAppearing()
    {
        base.OnAppearing();
        if (int.TryParse(ItemId, out var id) && _products.TryGetValue(id, out var p))
        {
            lblName.Text = p.Name;
            lblPrice.Text = $"${p.Price:F2}";
        }
    }
    private async void OnAdd(object sender, EventArgs e)
        => await DisplayAlert("Added", "Product added to cart!", "OK");
    private async void OnBack(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("..");
}

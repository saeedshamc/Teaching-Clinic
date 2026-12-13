using System.Collections.ObjectModel;
namespace ShopNav;
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
}
public partial class ProductsPage : ContentPage
{
    public ObservableCollection<Product> Products { get; } = new()
    {
        new Product { Id = 1, Name = "Wireless Headphones", Price = 79.99m },
        new Product { Id = 2, Name = "Smart Watch", Price = 199.99m },
        new Product { Id = 3, Name = "Laptop Stand", Price = 49.99m },
        new Product { Id = 4, Name = "USB-C Hub", Price = 39.99m },
    };
    public ProductsPage() { InitializeComponent(); BindingContext = this; }
    private async void OnSelect(object? sender, SelectionChangedEventArgs e)
    {
        if (e.CurrentSelection.FirstOrDefault() is Product p)
            await Shell.Current.GoToAsync($"ProductDetailPage?id={p.Id}");
    }
}

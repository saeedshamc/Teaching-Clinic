using System.Collections.ObjectModel;
namespace Session94;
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
        new Product { Id = 1, Name = "Laptop", Price = 999.99m },
        new Product { Id = 2, Name = "Phone", Price = 699.99m },
        new Product { Id = 3, Name = "Tablet", Price = 399.99m },
    };
    public ProductsPage() { InitializeComponent(); BindingContext = this; }
    private async void OnSelect(object? sender, SelectionChangedEventArgs e)
    {
        if (e.CurrentSelection.FirstOrDefault() is Product p)
            await Shell.Current.GoToAsync($"ProductDetailPage?id={p.Id}");
    }
}

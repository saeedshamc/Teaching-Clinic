using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using System.Collections.ObjectModel;
using System.Linq;
namespace Session95;
public partial class ProductsViewModel : ObservableObject
{
    private readonly ProductService _service;
    private readonly List<Product> _all;
    public ObservableCollection<Product> FilteredProducts { get; } = new();
    [ObservableProperty] private string _title = "Product Catalog";
    [ObservableProperty] private string _searchText = "";
    public ProductsViewModel(ProductService service)
    {
        _service = service;
        _all = _service.GetProducts();
        ApplyFilter();
    }
    partial void OnSearchTextChanged(string value) => ApplyFilter();
    private void ApplyFilter()
    {
        FilteredProducts.Clear();
        var filtered = string.IsNullOrWhiteSpace(SearchText)
            ? _all
            : _all.Where(p => p.Name.Contains(SearchText, StringComparison.OrdinalIgnoreCase)
                           || p.Category.Contains(SearchText, StringComparison.OrdinalIgnoreCase));
        foreach (var p in filtered) FilteredProducts.Add(p);
    }
}
public partial class ProductsPage : ContentPage
{
    public ProductsPage(ProductService service)
    {
        InitializeComponent();
        BindingContext = new ProductsViewModel(service);
    }
}

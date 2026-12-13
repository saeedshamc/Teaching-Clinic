using CommunityToolkit.Mvvm.ComponentModel;
using System.Collections.ObjectModel;
using System.Linq;
namespace CatalogApp;
public class StockColorConverter : IValueConverter
{
    public object Convert(object value, Type targetType, object parameter, CultureInfo culture)
        => value is true ? Colors.Green : Colors.Red;
    public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture)
        => throw new NotImplementedException();
}
public partial class CatalogViewModel : ObservableObject
{
    private readonly List<Product> _all;
    public ObservableCollection<Product> FilteredProducts { get; } = new();
    public List<string> Categories { get; } = new() { "All", "Electronics", "Office" };
    [ObservableProperty] private string _title = "Product Catalog";
    [ObservableProperty] private string _searchText = "";
    [ObservableProperty] private string _selectedCategory = "All";
    public CatalogViewModel(CatalogService service)
    {
        _all = service.GetProducts();
        ApplyFilter();
    }
    partial void OnSearchTextChanged(string value) => ApplyFilter();
    partial void OnSelectedCategoryChanged(string value) => ApplyFilter();
    private void ApplyFilter()
    {
        FilteredProducts.Clear();
        var q = _all.AsEnumerable();
        if (!string.IsNullOrWhiteSpace(SearchText))
            q = q.Where(p => p.Name.Contains(SearchText, StringComparison.OrdinalIgnoreCase));
        if (SelectedCategory != "All")
            q = q.Where(p => p.Category == SelectedCategory);
        foreach (var p in q) FilteredProducts.Add(p);
    }
}
public partial class CatalogPage : ContentPage
{
    public CatalogPage(CatalogService service)
    {
        InitializeComponent();
        Resources["StockColor"] = new StockColorConverter();
        BindingContext = new CatalogViewModel(service);
    }
}

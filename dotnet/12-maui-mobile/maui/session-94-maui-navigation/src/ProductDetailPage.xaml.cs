namespace Session94;
[QueryProperty(nameof(ItemId), "id")]
public partial class ProductDetailPage : ContentPage
{
    private static readonly Dictionary<int, (string Name, decimal Price)> _data = new()
    {
        [1] = ("Laptop", 999.99m),
        [2] = ("Phone", 699.99m),
        [3] = ("Tablet", 399.99m),
    };
    public string ItemId { get; set; } = "";
    public ProductDetailPage() { InitializeComponent(); }
    protected override void OnAppearing()
    {
        base.OnAppearing();
        if (int.TryParse(ItemId, out var id) && _data.TryGetValue(id, out var p))
        {
            lblName.Text = p.Name;
            lblPrice.Text = $"${p.Price:F2}";
            lblId.Text = $"ID: {id}";
        }
    }
    private async void OnBack(object sender, EventArgs e)
        => await Shell.Current.GoToAsync("..");
}

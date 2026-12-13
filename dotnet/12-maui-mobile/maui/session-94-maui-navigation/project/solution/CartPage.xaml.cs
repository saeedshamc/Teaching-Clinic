using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Runtime.CompilerServices;
namespace ShopNav;
public class CartItem { public string Name { get; set; } = ""; }
public partial class CartPage : ContentPage, INotifyPropertyChanged
{
    public ObservableCollection<CartItem> CartItems { get; } = new();
    private bool _hasItems;
    public bool HasItems { get => _hasItems; set { _hasItems = value; OnPropertyChanged(); } }
    public CartPage() { InitializeComponent(); BindingContext = this; }
    protected override void OnAppearing()
    {
        base.OnAppearing();
        CartItems.Clear();
        CartItems.Add(new CartItem { Name = "Wireless Headphones" });
        HasItems = CartItems.Count > 0;
    }
    private async void OnCheckout(object sender, EventArgs e)
        => await DisplayAlert("Checkout", "Order placed!", "OK");
    public new event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged([CallerMemberName] string? name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}

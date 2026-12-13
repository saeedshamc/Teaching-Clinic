using System.Collections.ObjectModel;
namespace ShopNav;
public class Order { public string Number { get; set; } = ""; public string Status { get; set; } = ""; }
public partial class OrdersPage : ContentPage
{
    public ObservableCollection<Order> Orders { get; } = new()
    {
        new Order { Number = "#ORD-001", Status = "Delivered" },
        new Order { Number = "#ORD-002", Status = "Processing" },
    };
    public OrdersPage() { InitializeComponent(); BindingContext = this; }
}

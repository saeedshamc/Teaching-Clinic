using System.Collections.ObjectModel;
namespace Session94;
public class Order { public string OrderNumber { get; set; } = ""; public string Status { get; set; } = ""; }
public partial class OrdersPage : ContentPage
{
    public ObservableCollection<Order> Orders { get; } = new()
    {
        new Order { OrderNumber = "#1001", Status = "Delivered" },
        new Order { OrderNumber = "#1002", Status = "Shipped" },
        new Order { OrderNumber = "#1003", Status = "Pending" },
    };
    public OrdersPage() { InitializeComponent(); BindingContext = this; }
}

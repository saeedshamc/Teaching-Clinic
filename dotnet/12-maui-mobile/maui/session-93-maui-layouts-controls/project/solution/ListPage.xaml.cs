using System.Collections.ObjectModel;
namespace ControlsApp;
public partial class ListPage : ContentPage
{
    public ObservableCollection<string> Items { get; } = new();
    public ListPage() { InitializeComponent(); BindingContext = this; }
    private void OnAdd(object sender, EventArgs e)
    {
        if (!string.IsNullOrWhiteSpace(txtItem.Text))
        {
            Items.Add(txtItem.Text);
            txtItem.Text = "";
        }
    }
}

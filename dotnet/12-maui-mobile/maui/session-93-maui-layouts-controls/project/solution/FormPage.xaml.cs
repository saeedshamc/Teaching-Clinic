namespace ControlsApp;
public partial class FormPage : ContentPage
{
    public FormPage() { InitializeComponent(); }
    protected override void OnAppearing()
    {
        base.OnAppearing();
        sliderPriority.ValueChanged += (s, e) => lblPriority.Text = $"Priority: {(int)e.NewValue}";
    }
    private async void OnSubmit(object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(txtName.Text))
        {
            await DisplayAlert("Error", "Name is required", "OK");
            return;
        }
        lblResult.Text = $"Submitted: {txtName.Text} ({pickerCat.SelectedItem})";
    }
}

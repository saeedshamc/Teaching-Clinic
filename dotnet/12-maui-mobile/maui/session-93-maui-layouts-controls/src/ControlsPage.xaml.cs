namespace Session93;
public partial class ControlsPage : ContentPage
{
    public ControlsPage() { InitializeComponent(); }
    private void OnPickerChanged(object? sender, EventArgs e)
    {
        if (picker.SelectedItem != null)
            DisplayAlert("Picker", $"Selected: {picker.SelectedItem}", "OK");
    }
    private void OnSliderChanged(object? sender, ValueChangedEventArgs e)
        => lblSlider.Text = $"Value: {(int)e.NewValue}";
    private void OnSwitchToggled(object? sender, ToggledEventArgs e)
        => lblSwitch.Text = e.Value ? "ON" : "OFF";
}

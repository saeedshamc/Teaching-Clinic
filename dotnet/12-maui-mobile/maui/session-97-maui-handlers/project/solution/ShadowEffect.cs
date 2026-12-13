using Microsoft.Maui.Controls;
namespace CustomControlsApp;
// Effect — attaches platform-specific behavior to a control
public class ShadowEffect : RoutingEffect
{
    public static readonly BindableProperty RadiusProperty =
        BindableProperty.Create(nameof(Radius), typeof(float), typeof(ShadowEffect), 8f);
    public float Radius
    {
        get => (float)GetValue(RadiusProperty);
        set => SetValue(RadiusProperty, value);
    }
    public ShadowEffect() : base($"{nameof(CustomControlsApp)}.{nameof(ShadowEffect)}") { }
}

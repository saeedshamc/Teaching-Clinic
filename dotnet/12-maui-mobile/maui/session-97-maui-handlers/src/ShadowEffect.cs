using Microsoft.Maui.Controls;
namespace Session97;
// Effect — attaches platform-specific behavior to a control
public class ShadowEffect : RoutingEffect
{
    public float Radius { get; set; } = 8f;
    public ShadowEffect() : base($"{nameof(Session97)}.{nameof(ShadowEffect)}") { }
}

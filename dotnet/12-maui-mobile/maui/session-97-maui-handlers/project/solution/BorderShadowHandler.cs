using Microsoft.Maui.Handlers;
namespace CustomControlsApp;
// Handler customization — extends Border handler
public static class BorderExtensions
{
    public static IViewBuilder Border(this IViewBuilder builder)
    {
        builder.AddHandler(Border.HandlerChanged);
        return builder;
    }
    private static void BorderHandlerChanged(object sender, EventArgs e)
    {
        // Platform-specific customization happens here
        // e.g., on Android: set elevation; on iOS: set layer.shadow
    }
}

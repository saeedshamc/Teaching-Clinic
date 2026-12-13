using Microsoft.Maui.Controls;
using Microsoft.Maui.Handlers;
namespace Session97;
// Handler customization — extends Entry handler mapping
public static class CustomMapper
{
    public static void ConfigureCustomMappers()
    {
        EntryHandler.Mapper.AppendToMapping("Placeholder", (handler, view) =>
        {
            if (view is Entry entry && !string.IsNullOrEmpty(entry.Placeholder))
            {
                // Customize placeholder appearance per platform
                // e.g., on Android set hint text color
            }
        });
        BorderHandler.Mapper.AppendToMapping(nameof(Border.StrokeShape), (handler, view) =>
        {
            // Customize border stroke shape per platform
        });
    }
}

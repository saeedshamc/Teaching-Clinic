using Microsoft.Extensions.Logging;
namespace Session97;
public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder.UseMauiApp<App>()
               .ConfigureFonts(fonts => fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular"));
        CustomMapper.ConfigureCustomMappers();
#if DEBUG
        builder.Logging.AddDebug();
#endif
        return builder.Build();
    }
}

// پاسخ پروژهٔ جلسه ۷۰ — Weather API Client
using System.Net.Http.Json;

public class WeatherService
{
    private readonly HttpClient _client;
    private readonly string _apiKey;

    public WeatherService(HttpClient client, string apiKey)
    {
        _client = client;
        _apiKey = apiKey;
        _client.BaseAddress = new Uri("https://api.openweathermap.org/");
    }

    public async Task<WeatherResponse?> GetWeatherAsync(string city)
    {
        var url = $"data/2.5/weather?q={city}&appid={_apiKey}&units=metric";
        var response = await _client.GetAsync(url);
        response.EnsureSuccessStatusCode();
        return await response.Content.ReadFromJsonAsync<WeatherResponse>();
    }
}

public record WeatherResponse(
    string Name,
    MainWeather Main,
    List<WeatherCondition> Weather);

public record MainWeather(double Temp, double FeelsLike, int Humidity);
public record WeatherCondition(string Main, string Description);

Console.WriteLine("WeatherService ready — inject HttpClient via IHttpClientFactory");

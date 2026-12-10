export interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  description: string;
  icon: string;
}

export interface ForecastDay {
  date: string;
  temp: number;
  icon: string;
}

const CITIES = ["tehran", "mashhad", "isfahan", "shiraz", "tabriz"];

const demoCurrent: Record<string, WeatherData> = {
  tehran: { city: "تهران", temp: 28, feelsLike: 30, humidity: 35, wind: 12, description: "آفتابی", icon: "☀️" },
  mashhad: { city: "مشهد", temp: 24, feelsLike: 25, humidity: 45, wind: 8, description: "نیمه‌ابری", icon: "⛅" },
  isfahan: { city: "اصفهان", temp: 31, feelsLike: 33, humidity: 20, wind: 15, description: "آفتابی", icon: "☀️" },
  shiraz: { city: "شیراز", temp: 26, feelsLike: 27, humidity: 40, wind: 10, description: "ابری", icon: "☁️" },
  tabriz: { city: "تبریز", temp: 18, feelsLike: 16, humidity: 55, wind: 14, description: "بارانی", icon: "🌧" },
};

function demoForecast(city: string): ForecastDay[] {
  const seed = city.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return Array.from({ length: 5 }, (_, i) => ({
    date: new Date(Date.now() + i * 86400000).toISOString().slice(0, 10),
    temp: 15 + ((seed + i * 7) % 20),
    icon: ["☀️", "⛅", "☁️", "🌧", "⛅"][i],
  }));
}

export async function getWeather(city: string): Promise<{ current: WeatherData; forecast: ForecastDay[] } | null> {
  const key = process.env.OPENWEATHER_API_KEY;
  const q = city.toLowerCase();

  if (!key) {
    const current = demoCurrent[q];
    if (!current) return null;
    return { current, forecast: demoForecast(q) };
  }

  const [curRes, fcRes] = await Promise.all([
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=fa&appid=${key}`, { next: { revalidate: 600 } }),
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&lang=fa&appid=${key}`, { next: { revalidate: 600 } }),
  ]);
  if (!curRes.ok) return null;

  const d = await curRes.json();
  const current: WeatherData = {
    city: d.name,
    temp: Math.round(d.main.temp),
    feelsLike: Math.round(d.main.feels_like),
    humidity: d.main.humidity,
    wind: Math.round(d.wind.speed * 3.6),
    description: d.weather[0].description,
    icon: getIcon(d.weather[0].main),
  };

  let forecast: ForecastDay[] = [];
  if (fcRes.ok) {
    const fd = await fcRes.json();
    // هر ۸ آیتم = یک روز (هر ۳ ساعت)
    forecast = fd.list.filter((_: any, i: number) => i % 8 === 0).slice(0, 5).map((item: any) => ({
      date: new Date(item.dt * 1000).toISOString().slice(0, 10),
      temp: Math.round(item.main.temp),
      icon: getIcon(item.weather[0].main),
    }));
  }
  return { current, forecast };
}

function getIcon(main: string): string {
  const map: Record<string, string> = {
    Clear: "☀️", Clouds: "☁️", Rain: "🌧", Drizzle: "🌦",
    Thunderstorm: "⛈", Snow: "❄️", Mist: "🌫", Fog: "🌫",
  };
  return map[main] ?? "🌤";
}

export const supportedCities = CITIES;

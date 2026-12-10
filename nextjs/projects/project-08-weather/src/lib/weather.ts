export interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  description: string;
}

// دادهٔ demo وقتی API key نیست
const demoData: Record<string, WeatherData> = {
  tehran: { city: "تهران", temp: 28, feelsLike: 30, humidity: 35, wind: 12, description: "آفتابی" },
  mashhad: { city: "مشهد", temp: 24, feelsLike: 25, humidity: 45, wind: 8, description: "نیمه‌ابری" },
  isfahan: { city: "اصفهان", temp: 31, feelsLike: 33, humidity: 20, wind: 15, description: "آفتابی" },
};

export async function getWeather(city: string): Promise<WeatherData | null> {
  const key = process.env.OPENWEATHER_API_KEY;
  const q = city.toLowerCase();

  if (!key) {
    return demoData[q] ?? null;
  }

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=fa&appid=${key}`,
    { next: { revalidate: 600 } }
  );
  if (!res.ok) return null;
  const d = await res.json();
  return {
    city: d.name,
    temp: Math.round(d.main.temp),
    feelsLike: Math.round(d.main.feels_like),
    humidity: d.main.humidity,
    wind: Math.round(d.wind.speed * 3.6),
    description: d.weather[0].description,
  };
}

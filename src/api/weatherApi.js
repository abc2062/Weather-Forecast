
const API_URL = "https://api.open-meteo.com/v1/forecast";

// List of cities
export const cities = [
  {
    name: "Kathmandu",
    country: "Nepal",
    latitude: 27.7172,
    longitude: 85.3240
  },
  {
    name: "Pokhara",
    country: "Nepal",
    latitude: 28.2096,
    longitude: 83.9856
  },
  {
    name: "New Delhi",
    country: "India",
    latitude: 28.6139,
    longitude: 77.2090
  },
  {
    name: "London",
    country: "UK",
    latitude: 51.5072,
    longitude: -0.1276
  },
  {
    name: "Tokyo",
    country: "Japan",
    latitude: 35.6762,
    longitude: 139.6503
  },
  {
    name: "Dubai",
    country: "UAE",
    latitude: 25.2048,
    longitude: 55.2708
  },
  {
    name: "New York",
    country: "USA",
    latitude: 40.7128,
    longitude: -74.0060
  }
];

// Get weather information
export const getWeather = async (city) => {
  const url = `${API_URL}?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Weather data could not be loaded");
  }

  const data = await response.json();

  return data;
};

// Convert weather codes into descriptions
export const getWeatherCondition = (code) => {
  const conditions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Foggy",
    51: "Light Drizzle",
    53: "Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Light Snow",
    73: "Snow",
    75: "Heavy Snow",
    80: "Rain Showers",
    81: "Rain Showers",
    82: "Heavy Rain Showers",
    85: "Snow Showers",
    86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm",
    99: "Heavy Thunderstorm"
  };

  return conditions[code] || "Unknown Weather";
};

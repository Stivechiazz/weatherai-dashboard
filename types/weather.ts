// types/weather.ts

export interface CurrentWeather {
  temperature: number;
  humidity: number;
  wind_speed: number;    // 💡 Changed from windSpeed
  condition: string;
  condition_code?: string; 
}

export interface ForecastDay {
  date: string;
  min_temp: number;      // 💡 Changed from minTemp
  max_temp: number;      // 💡 Changed from maxTemp
  condition: string;
}

export interface WeatherResponse {
  location?: {
    lat: number;
    lon: number;
    timezone?: string;
  };
  current: CurrentWeather;
  forecast: ForecastDay[];
  ai_summary?: string;   // 💡 Changed from aiSummary
}
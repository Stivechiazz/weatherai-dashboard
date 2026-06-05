const BASE_URL = "https://api.weather-ai.co";

const headers = {
  Authorization: `Bearer ${process.env.WEATHER_AI_API_KEY}`,
};

export async function getWeather(lat: number, lon: number, days = 7) {
  const res = await fetch(
    `${BASE_URL}/v1/weather?lat=${lat}&lon=${lon}&days=${days}`,
    { headers, cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch weather");
  return res.json();
}

export async function getForecast(lat: number, lon: number, days = 7) {
  const res = await fetch(
    `${BASE_URL}/v1/forecast?lat=${lat}&lon=${lon}&days=${days}`,
    { headers, cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch forecast");
  return res.json();
}

export async function getGeoLocation() {
  try {
    const res = await fetch(`${BASE_URL}/v1/weather-geo`, { headers, cache: "no-store" });
    
    if (!res.ok) {
      // If the server returns a 500 or 404, throw to hit the catch block below
      throw new Error("Server response not OK");
    }
    
    return await res.json();
  } catch (error) {
    console.warn("IP-based geolocation failed. Falling back to default coordinates.", error);
    
    return {
      location: {
        lat: -1.2921,
        lon: 36.8219,
        timezone: "Africa/Nairobi"
      }
    };
  }
}

export async function getUsage() {
  const res = await fetch(`${BASE_URL}/v1/usage`, { headers, cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch usage");
  return res.json();
}
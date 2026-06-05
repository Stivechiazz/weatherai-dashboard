import SearchForm from "@/components/SearchForm";
import CurrentWeather from "@/components/CurrentWeather";
import ForecastGrid from "@/components/ForecastGrid";
import AISummary from "@/components/AISummary";
import UsageCard from "@/components/UsageCard";

import { getWeather, getForecast, getUsage, getGeoLocation } from "@/lib/weather-ai";


export const dynamic = "force-dynamic";
export const revalidate = 0; 

interface PageProps {
  searchParams: Promise<{ city?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const cityQuery = params?.city;

  // Global fallbacks (Nairobi)
  let lat = -1.2921;
  let lon = 36.8219;
  let displayCity = "Nairobi";

  
  if (cityQuery) {
    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(cityQuery)}&format=json&limit=1`,
        {
          headers: { "User-Agent": "WeatherAIDashboard/1.0" },
          next: { revalidate: 86400 }
        }
      );
      const geoData = await geoRes.json();

      if (geoData && geoData.length > 0) {
        lat = parseFloat(geoData[0].lat);
        lon = parseFloat(geoData[0].lon);
        displayCity = geoData[0].display_name.split(",")[0];
      } else {
        displayCity = cityQuery;
      }
    } catch (e) {
      console.error("Geocoding failed:", e);
      displayCity = cityQuery;
    }
  } else {
    try {
      const geo = await getGeoLocation();
      if (geo && geo.location?.lat && geo.location?.lon) {
        lat = Number(geo.location.lat);
        lon = Number(geo.location.lon);
        displayCity = geo.location.timezone?.split("/")[1] || "Nairobi";
      }
    } catch (error) {
      console.error("IP lookup failed:", error);
    }
  }

  //  fechh api data payloads
  let weather = null;
  let forecastData = null;
  let usage = null;

  try {
    const responses = await Promise.allSettled([
      getWeather(lat, lon),
      getForecast(lat, lon),
      getUsage(),
    ]);

    weather = responses[0].status === "fulfilled" ? responses[0].value : null;
    forecastData = responses[1].status === "fulfilled" ? responses[1].value : null;
    usage = responses[2].status === "fulfilled" ? responses[2].value : null;
  } catch (error) {
    console.error("Data syncing failed:", error);
  }

  //  Extract exact values matching raw api structures
  const currentTemp = weather?.current?.temperature ?? 0;
  const currentWind = weather?.current?.wind_speed ?? weather?.current?.windSpeed ?? 0;
  const currentHumidity = weather?.current?.humidity ?? 55; 
  const currentCondition = weather?.current?.condition ?? `Code ${weather?.current?.condition_code || "Unknown"}`;

  
  const aiSummaryText = weather?.ai_summary || weather?.aiSummary || "No AI summary available for this region currently.";

  
  const requestsUsed = usage?.used?.requests ?? usage?.used ?? 0;
  const requestsRemaining = usage?.remaining?.requests ?? usage?.remaining ?? 866;

  return (
    <main className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">WeatherAI Dashboard</h1>
        <span className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium border border-blue-100 uppercase tracking-wider">
          📍 {displayCity.replace("_", " ")} ({lat.toFixed(2)}, {lon.toFixed(2)})
        </span>
      </div>

      <SearchForm defaultValue={cityQuery} />

      <div className="mt-6">
        <CurrentWeather
          temperature={currentTemp}
          humidity={currentHumidity}
          windSpeed={currentWind}
          condition={currentCondition}
        />
      </div>

      <div className="mt-6">
        <AISummary summary={aiSummaryText} />
      </div>

      <div className="mt-6">
        <ForecastGrid forecast={forecastData?.forecast || []} />
      </div>

      <div className="mt-6">
        <UsageCard
          used={requestsUsed}
          remaining={requestsRemaining}
        />
      </div>
    </main>
  );
}
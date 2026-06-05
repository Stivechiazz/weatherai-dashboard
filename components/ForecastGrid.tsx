import ForecastCard from "./ForecastCard";

interface ForecastDay {
  date?: string;
  min_temp?: number;
  minTemp?: number;
  max_temp?: number;
  maxTemp?: number;
  condition?: string;
  condition_code?: string;
}

export default function ForecastGrid({
  forecast,
}: {
  forecast: ForecastDay[];
}) {
 
  if (!forecast || !Array.isArray(forecast) || forecast.length === 0) {
    return (
      <div className="text-gray-500 italic p-6 text-center border rounded-xl border-dashed bg-gray-50/50">
        No forecast data available for this location.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">7-Day Forecast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {forecast.map((day, idx) => {
          // Normalizing: Extract values looking safely at both snake_case and camelCase API structures
          const targetDate = day.date || `Day ${idx + 1}`;
          const minT = day.minTemp ?? day.min_temp ?? 0;
          const maxT = day.maxTemp ?? day.max_temp ?? 0;
          const cond = day.condition || `Status Code ${day.condition_code || "Unknown"}`;

          return (
            <ForecastCard
              key={targetDate + idx}
              date={targetDate}
              minTemp={minT}
              maxTemp={maxT}
              condition={cond}
            />
          );
        })}
      </div>
    </div>
  );
}
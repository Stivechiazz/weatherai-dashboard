
type Props = {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
};

export default function CurrentWeather({
  temperature,
  humidity,
  windSpeed,
  condition,
}: Props) {
  return (
    <div className="rounded-xl border p-6 shadow-sm">
      <h2 className="text-xl font-bold mb-4">
        Current Weather
      </h2>

      <p className="text-4xl font-bold">
        {temperature}°C
      </p>

      <p>{condition}</p>

      <div className="mt-4 space-y-1">
        <p>Humidity: {humidity}%</p>
        <p>Wind: {windSpeed} km/h</p>
      </div>
    </div>
  );
}
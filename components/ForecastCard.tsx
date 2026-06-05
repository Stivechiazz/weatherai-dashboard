type Props = {
  date: string;
  minTemp: number;
  maxTemp: number;
  condition: string;
};

export default function ForecastCard({
  date,
  minTemp,
  maxTemp,
  condition,
}: Props) {

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="border rounded-xl p-4 flex flex-col justify-between bg-white shadow-sm text-center">
      <div>

        <p className="font-semibold text-gray-700">
          {isNaN(new Date(date).getTime()) ? date : formattedDate}
        </p>
        <p className="text-sm text-gray-500 mt-1 capitalize">{condition}</p>
      </div>

      <div className="mt-4 pt-2 border-t border-gray-50">
        <p className="text-sm font-medium text-gray-900">
          <span className="text-blue-500 font-semibold">{Math.round(minTemp)}°</span>
          <span className="text-gray-300 mx-1">/</span>
          <span className="text-red-500 font-semibold">{Math.round(maxTemp)}°</span>
        </p>
      </div>
    </div>
  );
}
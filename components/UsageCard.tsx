export default function UsageCard({
  used,
  remaining,
}: {
  used: number;
  remaining: number;
}) {
  return (
    <div className="border rounded-xl p-6">
      <h2 className="font-bold mb-3">
        API Usage
      </h2>

      <p>Used: {used}</p>
      <p>Remaining: {remaining}</p>
    </div>
  );
}
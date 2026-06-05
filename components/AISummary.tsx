// components/AISummary.tsx

export default function AISummary({
  summary,
}: {
  summary: string;
}) {
  return (
    <div className="mt-6 border border-indigo-100 rounded-xl p-6 bg-gradient-to-br from-indigo-50/40 via-white to-purple-50/30 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        {/* pic */}
        <svg 
          className="w-5 h-5 text-indigo-600 animate-pulse" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21l-.813-5.096L3 15l5.187-.813L9 9l.813 5.187L15 15l-5.187.813zM19.071 4.929l-.707 3.536-3.536.707 3.536.707.707 3.536.707-3.536 3.536-.707-3.536-.707-.707-3.536z" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">
          AI Weather Insights
        </h2>
      </div>

      <p className="text-gray-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
        {summary}
      </p>
    </div>
  );
}
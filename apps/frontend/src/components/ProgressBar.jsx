export default function ProgressBar({ percentage = 0 }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm font-medium">
        <span>Your progress</span>
        <span className="text-brand">{percentage}%</span>
      </div>
      <div className="h-2.5 w-full rounded bg-slate-200">
        <div className="h-2.5 rounded bg-brand transition-all" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export function ChartBars({
  values,
  labels,
  tone = "primary",
  compact = false,
}: {
  values: number[];
  labels: string[];
  tone?: "primary" | "muted" | "green";
  compact?: boolean;
}) {
  const max = Math.max(...values, 1);

  return (
    <div className={`chart ${compact ? "chart--compact" : ""}`}>
      <div className="chart-bars">
        {values.map((value, index) => (
          <div key={`bar-${index}`} className="chart-column">
            <div
              className={`chart-bar chart-bar--${tone} ${index === values.length - 1 ? "is-highlighted" : ""}`}
              style={{ height: `${Math.max(12, (value / max) * 100)}%` }}
            />
          </div>
        ))}
      </div>
      <div className="chart-labels">
        {labels.map((label, index) => (
          <span key={`label-${index}`}>{label}</span>
        ))}
      </div>
    </div>
  );
}

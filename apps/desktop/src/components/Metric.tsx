type MetricProps = {
  label: string;
  value: string;
  detail?: string;
  percent?: number;
};

export function Metric({ label, value, detail, percent }: MetricProps) {
  return (
    <div className="metric">
      <div className="metric-heading">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      {percent !== undefined && (
        <div className="metric-track">
          <div className="metric-fill" style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} />
        </div>
      )}
      {detail && <small>{detail}</small>}
    </div>
  );
}

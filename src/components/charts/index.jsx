export const Sparkline = ({ data, color = "#7C3AED", height = 80 }) => {
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const W = 300, H = height;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / range) * (H - 10) - 5}`).join(" ");
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${H} ${pts} ${W},${H}`} fill={`url(#sg${color.replace("#", "")})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Donut = ({ data, size = 120 }) => {
  const total = data.reduce((s, d) => s + d.value, 0), r = 40, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  let cum = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      {data.map((d, i) => {
        const pct = d.value / total;
        const el = <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth="16" strokeDasharray={`${pct * circ} ${circ}`} strokeDashoffset={-cum * circ} style={{ transform: "rotate(-90deg)", transformOrigin: "60px 60px" }} />;
        cum += pct;
        return el;
      })}
      <circle cx={cx} cy={cy} r="30" fill="white" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E1B4B" fontFamily="Sora">{total}</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="8" fill="#9CA3AF" fontFamily="Plus Jakarta Sans">Tugas</text>
    </svg>
  );
};

export const Bars = ({ data, height = 140 }) => {
  const mx = Math.max(...data.flatMap(d => [d.aktif, d.selesai]));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height, padding: "0 4px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, height: "100%", justifyContent: "flex-end" }}>
          <div style={{ width: "100%", display: "flex", gap: 2, alignItems: "flex-end" }}>
            <div style={{ flex: 1, borderRadius: "4px 4px 0 0", background: "linear-gradient(180deg,#7C3AED,#A855F7)", height: `${(d.aktif / mx) * (height - 20)}px`, transition: `height .5s cubic-bezier(.34,1.56,.64,1) ${i * 40}ms`, minHeight: 4 }} />
            <div style={{ flex: 1, borderRadius: "4px 4px 0 0", background: "linear-gradient(180deg,#10B981,#06B6D4)", height: `${(d.selesai / mx) * (height - 20)}px`, transition: `height .5s cubic-bezier(.34,1.56,.64,1) ${i * 40 + 20}ms`, minHeight: 4 }} />
          </div>
          <span style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500 }}>{d.name}</span>
        </div>
      ))}
    </div>
  );
};
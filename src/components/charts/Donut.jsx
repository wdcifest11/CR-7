export const Donut = ({ data, size = 120 }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 40, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  let cum = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      {data.map((d, i) => {
        const pct = d.value / total;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={d.color} strokeWidth="16"
            strokeDasharray={`${pct * circ} ${circ}`}
            strokeDashoffset={-cum * circ}
            style={{ transform: "rotate(-90deg)", transformOrigin: "60px 60px" }}
          />
        );
        cum += pct;
        return el;
      })}
      <circle cx={cx} cy={cy} r="30" fill="white" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E1B4B" fontFamily="Sora">{total}</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="8" fill="#9CA3AF" fontFamily="Plus Jakarta Sans">Tugas</text>
    </svg>
  );
};

export default Donut;
export const Bars = ({ data, height = 140 }) => {
  const mx = Math.max(...data.flatMap((d) => [d.aktif, d.selesai]));
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 6,
        height,
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            height: "100%",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              gap: 2,
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                flex: 1,
                borderRadius: "4px 4px 0 0",
                background: "linear-gradient(180deg,#7C3AED,#A855F7)",
                height: `${(d.aktif / mx) * (height - 20)}px`,
                transition: `height .5s cubic-bezier(.34,1.56,.64,1) ${i * 40}ms`,
                minHeight: 4,
              }}
            />
            <div
              style={{
                flex: 1,
                borderRadius: "4px 4px 0 0",
                background: "linear-gradient(180deg,#10B981,#06B6D4)",
                height: `${(d.selesai / mx) * (height - 20)}px`,
                transition: `height .5s cubic-bezier(.34,1.56,.64,1) ${i * 40 + 20}ms`,
                minHeight: 4,
              }}
            />
          </div>
          <span style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500 }}>
            {d.name}
          </span>
        </div>
      ))}
    </div>
  );
};
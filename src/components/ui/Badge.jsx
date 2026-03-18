export const Badge = ({ children, color, bg, size = "sm" }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: size === "sm" ? "3px 8px" : "5px 12px",
      borderRadius: 100,
      fontSize: size === "sm" ? 11 : 12,
      fontWeight: 600,
      letterSpacing: "0.02em",
      color: color || "#6B7280",
      background: bg || "rgba(107,114,128,0.1)",
    }}
  >
    {children}
  </span>
);
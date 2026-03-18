export const Card = ({ children, style = {}, hover = false, padding = 24, onClick }) => (
  <div
    onClick={onClick}
    className={hover ? "ch" : ""}
    style={{
      background: "#fff",
      borderRadius: 16,
      border: "1px solid rgba(124,58,237,.07)",
      boxShadow: "0 1px 4px rgba(124,58,237,.06)",
      padding,
      overflow: "hidden",
      cursor: onClick ? "pointer" : "default",
      transition: "all .2s ease",
      ...style,
    }}
  >
    {children}
  </div>
);
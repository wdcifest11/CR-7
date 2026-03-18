import { Icon } from "../Icon";

export const Empty = ({ icon, title, desc, action }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 24px",
      textAlign: "center",
    }}
  >
    <div
      style={{
        width: 60,
        height: 60,
        borderRadius: 16,
        background:
          "linear-gradient(135deg,rgba(124,58,237,.08),rgba(168,85,247,.13))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 18,
        animation: "float 3s ease-in-out infinite",
      }}
    >
      <Icon name={icon} size={26} color="#7C3AED" sw={1.5} />
    </div>
    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#1E1B4B", marginBottom: 7 }}>
      {title}
    </h3>
    <p style={{ fontSize: 13.5, color: "#9CA3AF", maxWidth: 280, lineHeight: 1.65 }}>
      {desc}
    </p>
    {action && <div style={{ marginTop: 22 }}>{action}</div>}
  </div>
);
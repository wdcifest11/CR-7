import { useEffect } from "react";
import { Icon } from "../Icon";

export const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  const cfg = {
    success: { bg: "#10B981", icon: "check" },
    error: { bg: "#EF4444", icon: "x" },
    warning: { bg: "#F59E0B", icon: "bell" },
  };
  const c = cfg[type];
  return (
    <div
      className="asr"
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "11px 16px",
        background: "linear-gradient(135deg,#1E1B4B,#312E81)",
        borderRadius: 12,
        boxShadow: "0 8px 32px rgba(124,58,237,.25)",
        minWidth: 270,
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          background: c.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon name={c.icon} size={12} color="#fff" sw={2.5} />
      </div>
      <span style={{ color: "#fff", fontSize: 13, fontWeight: 500 }}>
        {message}
      </span>
      <button
        onClick={onClose}
        style={{
          marginLeft: "auto",
          color: "rgba(255,255,255,.4)",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <Icon name="x" size={12} />
      </button>
    </div>
  );
};
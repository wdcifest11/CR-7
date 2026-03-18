import { useEffect } from "react";
import { Icon } from "../Icon";

export const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  const W = { sm: 420, md: 520, lg: 640 };
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div
      className="ai"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(30,27,75,.35)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 24,
      }}
    >
      <div
        className="asi"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 20,
          boxShadow: "0 24px 80px rgba(124,58,237,.18)",
          width: "100%",
          maxWidth: W[size],
          maxHeight: "90vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 22px",
            borderBottom: "1px solid rgba(124,58,237,.07)",
            background:
              "linear-gradient(135deg,rgba(124,58,237,.03),rgba(168,85,247,.03))",
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E1B4B" }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              border: "1px solid rgba(124,58,237,.12)",
              background: "rgba(124,58,237,.05)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7C3AED",
              cursor: "pointer",
            }}
          >
            <Icon name="x" size={14} />
          </button>
        </div>
        <div style={{ padding: 22, overflowY: "auto", flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
};
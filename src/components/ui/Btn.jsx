import { useState } from "react";
import { Icon } from "../Icon";

export const Btn = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled,
  icon,
  full,
  style = {},
  type,
}) => {
  const V = {
    primary: {
      background: "linear-gradient(135deg,#7C3AED,#A855F7)",
      color: "#fff",
      border: "none",
      boxShadow: "0 4px 16px rgba(124,58,237,.35)",
    },
    secondary: {
      background: "rgba(255,255,255,.85)",
      color: "#1E1B4B",
      border: "1.5px solid rgba(124,58,237,.15)",
      boxShadow: "0 1px 4px rgba(0,0,0,.05)",
    },
    ghost: {
      background: "transparent",
      color: "#6B7280",
      border: "none",
      boxShadow: "none",
    },
    danger: {
      background: "linear-gradient(135deg,#EF4444,#F97316)",
      color: "#fff",
      border: "none",
      boxShadow: "0 4px 14px rgba(239,68,68,.3)",
    },
    outline: {
      background: "rgba(255,255,255,.15)",
      color: "#fff",
      border: "1.5px solid rgba(255,255,255,.4)",
      boxShadow: "none",
      backdropFilter: "blur(10px)",
    },
    softPurple: {
      background: "rgba(124,58,237,.08)",
      color: "#7C3AED",
      border: "1.5px solid rgba(124,58,237,.15)",
      boxShadow: "none",
    },
  };
  const S = {
    sm: { padding: "6px 12px", fontSize: 12, height: 30 },
    md: { padding: "9px 16px", fontSize: 13.5, height: 38 },
    lg: { padding: "13px 28px", fontSize: 15.5, height: 48 },
  };
  const [h, setH] = useState(false);
  return (
    <button
      type={type || "button"}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        fontFamily: "inherit",
        fontWeight: 600,
        borderRadius: 10,
        transition: "all .15s ease",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        width: full ? "100%" : "auto",
        transform: h && !disabled ? "translateY(-1px)" : "none",
        ...V[variant],
        ...S[size],
        ...style,
      }}
    >
      {icon && (
        <Icon
          name={icon}
          size={size === "sm" ? 13 : size === "md" ? 15 : 17}
          color="currentColor"
          sw={2}
        />
      )}
      {children}
    </button>
  );
};
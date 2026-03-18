import { useState } from "react";
import { Icon } from "../Icon";

export const Field = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  multiline,
  rows = 4,
  required,
}) => {
  const [f, setF] = useState(false);
  const base = {
    width: "100%",
    padding: icon ? "10px 12px 10px 38px" : "10px 14px",
    border: `1.5px solid ${f ? "#7C3AED" : "rgba(124,58,237,.15)"}`,
    borderRadius: 10,
    fontSize: 14,
    fontFamily: "inherit",
    background: "rgba(255,255,255,.85)",
    color: "#1E1B4B",
    outline: "none",
    transition: "all .15s",
    boxShadow: f ? "0 0 0 3px rgba(124,58,237,.1)" : "none",
    resize: multiline ? "vertical" : "none",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#4C1D95",
            letterSpacing: ".06em",
            textTransform: "uppercase",
          }}
        >
          {label}
          {required && (
            <span style={{ color: "#EF4444", marginLeft: 3 }}>*</span>
          )}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: 11,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#A78BFA",
              pointerEvents: "none",
            }}
          >
            <Icon name={icon} size={15} />
          </span>
        )}
        {multiline ? (
          <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            onFocus={() => setF(true)}
            onBlur={() => setF(false)}
            style={base}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            onFocus={() => setF(true)}
            onBlur={() => setF(false)}
            style={base}
          />
        )}
      </div>
    </div>
  );
};
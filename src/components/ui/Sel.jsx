import { useState } from "react";

export const Sel = ({ label, value, onChange, options, required }) => {
  const [f, setF] = useState(false);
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
      <select
        value={value}
        onChange={onChange}
        onFocus={() => setF(true)}
        onBlur={() => setF(false)}
        style={{
          width: "100%",
          padding: "10px 14px",
          border: `1.5px solid ${f ? "#7C3AED" : "rgba(124,58,237,.15)"}`,
          borderRadius: 10,
          fontSize: 14,
          fontFamily: "inherit",
          background: "rgba(255,255,255,.85)",
          color: "#1E1B4B",
          outline: "none",
          cursor: "pointer",
          boxShadow: f ? "0 0 0 3px rgba(124,58,237,.1)" : "none",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237C3AED' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
};
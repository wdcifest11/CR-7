import { useState, useEffect } from "react";
import { Icon } from "../Icon";

export const Badge = ({ children, color, bg, size = "sm" }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: size === "sm" ? "3px 8px" : "5px 12px", borderRadius: 100, fontSize: size === "sm" ? 11 : 12, fontWeight: 600, letterSpacing: "0.02em", color: color || "#6B7280", background: bg || "rgba(107,114,128,0.1)" }}>
    {children}
  </span>
);

export const Btn = ({ children, variant = "primary", size = "md", onClick, disabled, icon, full, style = {}, type }) => {
  const V = {
    primary:    { background: "linear-gradient(135deg,#7C3AED,#A855F7)", color: "#fff", border: "none", boxShadow: "0 4px 16px rgba(124,58,237,.35)" },
    secondary:  { background: "rgba(255,255,255,.85)", color: "#1E1B4B", border: "1.5px solid rgba(124,58,237,.15)", boxShadow: "0 1px 4px rgba(0,0,0,.05)" },
    ghost:      { background: "transparent", color: "#6B7280", border: "none", boxShadow: "none" },
    danger:     { background: "linear-gradient(135deg,#EF4444,#F97316)", color: "#fff", border: "none", boxShadow: "0 4px 14px rgba(239,68,68,.3)" },
    outline:    { background: "rgba(255,255,255,.15)", color: "#fff", border: "1.5px solid rgba(255,255,255,.4)", boxShadow: "none", backdropFilter: "blur(10px)" },
    softPurple: { background: "rgba(124,58,237,.08)", color: "#7C3AED", border: "1.5px solid rgba(124,58,237,.15)", boxShadow: "none" },
  };
  const S = {
    sm: { padding: "6px 12px", fontSize: 12, height: 30 },
    md: { padding: "9px 16px", fontSize: 13.5, height: 38 },
    lg: { padding: "13px 28px", fontSize: 15.5, height: 48 },
  };
  const [h, setH] = useState(false);
  return (
    <button type={type || "button"} onClick={onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "inherit", fontWeight: 600, borderRadius: 10, transition: "all .15s ease", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, width: full ? "100%" : "auto", transform: h && !disabled ? "translateY(-1px)" : "none", ...V[variant], ...S[size], ...style }}>
      {icon && <Icon name={icon} size={size === "sm" ? 13 : size === "md" ? 15 : 17} color="currentColor" sw={2} />}
      {children}
    </button>
  );
};

export const Field = ({ label, type = "text", value, onChange, placeholder, icon, multiline, rows = 4, required }) => {
  const [f, setF] = useState(false);
  const base = { width: "100%", padding: icon ? "10px 12px 10px 38px" : "10px 14px", border: `1.5px solid ${f ? "#7C3AED" : "rgba(124,58,237,.15)"}`, borderRadius: 10, fontSize: 14, fontFamily: "inherit", background: "rgba(255,255,255,.85)", color: "#1E1B4B", outline: "none", transition: "all .15s", boxShadow: f ? "0 0 0 3px rgba(124,58,237,.1)" : "none", resize: multiline ? "vertical" : "none" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 11, fontWeight: 700, color: "#4C1D95", letterSpacing: ".06em", textTransform: "uppercase" }}>{label}{required && <span style={{ color: "#EF4444", marginLeft: 3 }}>*</span>}</label>}
      <div style={{ position: "relative" }}>
        {icon && <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "#A78BFA", pointerEvents: "none" }}><Icon name={icon} size={15} /></span>}
        {multiline
          ? <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows} onFocus={() => setF(true)} onBlur={() => setF(false)} style={base} />
          : <input type={type} value={value} onChange={onChange} placeholder={placeholder} onFocus={() => setF(true)} onBlur={() => setF(false)} style={base} />}
      </div>
    </div>
  );
};

export const Sel = ({ label, value, onChange, options, required }) => {
  const [f, setF] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 11, fontWeight: 700, color: "#4C1D95", letterSpacing: ".06em", textTransform: "uppercase" }}>{label}{required && <span style={{ color: "#EF4444", marginLeft: 3 }}>*</span>}</label>}
      <select value={value} onChange={onChange} onFocus={() => setF(true)} onBlur={() => setF(false)}
        style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${f ? "#7C3AED" : "rgba(124,58,237,.15)"}`, borderRadius: 10, fontSize: 14, fontFamily: "inherit", background: "rgba(255,255,255,.85)", color: "#1E1B4B", outline: "none", cursor: "pointer", boxShadow: f ? "0 0 0 3px rgba(124,58,237,.1)" : "none", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%237C3AED' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
};

export const Card = ({ children, style = {}, hover = false, padding = 24, onClick }) => (
  <div onClick={onClick} className={hover ? "ch" : ""}
    style={{ background: "#fff", borderRadius: 16, border: "1px solid rgba(124,58,237,.07)", boxShadow: "0 1px 4px rgba(124,58,237,.06)", padding, overflow: "hidden", cursor: onClick ? "pointer" : "default", transition: "all .2s ease", ...style }}>
    {children}
  </div>
);

export const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  const W = { sm: 420, md: 520, lg: 640 };
  useEffect(() => { document.body.style.overflow = isOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div className="ai" onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(30,27,75,.35)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 24 }}>
      <div className="asi" onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, boxShadow: "0 24px 80px rgba(124,58,237,.18)", width: "100%", maxWidth: W[size], maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 22px", borderBottom: "1px solid rgba(124,58,237,.07)", background: "linear-gradient(135deg,rgba(124,58,237,.03),rgba(168,85,247,.03))" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1E1B4B" }}>{title}</h3>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid rgba(124,58,237,.12)", background: "rgba(124,58,237,.05)", display: "flex", alignItems: "center", justifyContent: "center", color: "#7C3AED", cursor: "pointer" }}>
            <Icon name="x" size={14} />
          </button>
        </div>
        <div style={{ padding: 22, overflowY: "auto", flex: 1 }}>{children}</div>
      </div>
    </div>
  );
};

export const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  const cfg = { success: { bg: "#10B981", icon: "check" }, error: { bg: "#EF4444", icon: "x" }, warning: { bg: "#F59E0B", icon: "bell" } };
  const c = cfg[type];
  return (
    <div className="asr" style={{ position: "fixed", top: 20, right: 20, zIndex: 2000, display: "flex", alignItems: "center", gap: 10, padding: "11px 16px", background: "linear-gradient(135deg,#1E1B4B,#312E81)", borderRadius: 12, boxShadow: "0 8px 32px rgba(124,58,237,.25)", minWidth: 270 }}>
      <div style={{ width: 22, height: 22, borderRadius: 6, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon name={c.icon} size={12} color="#fff" sw={2.5} />
      </div>
      <span style={{ color: "#fff", fontSize: 13, fontWeight: 500 }}>{message}</span>
      <button onClick={onClose} style={{ marginLeft: "auto", color: "rgba(255,255,255,.4)", background: "none", border: "none", cursor: "pointer" }}>
        <Icon name="x" size={12} />
      </button>
    </div>
  );
};

export const Empty = ({ icon, title, desc, action }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 24px", textAlign: "center" }}>
    <div style={{ width: 60, height: 60, borderRadius: 16, background: "linear-gradient(135deg,rgba(124,58,237,.08),rgba(168,85,247,.13))", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, animation: "float 3s ease-in-out infinite" }}>
      <Icon name={icon} size={26} color="#7C3AED" sw={1.5} />
    </div>
    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#1E1B4B", marginBottom: 7 }}>{title}</h3>
    <p style={{ fontSize: 13.5, color: "#9CA3AF", maxWidth: 280, lineHeight: 1.65 }}>{desc}</p>
    {action && <div style={{ marginTop: 22 }}>{action}</div>}
  </div>
);
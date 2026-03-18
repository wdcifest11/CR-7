import { useState } from "react";
import { Icon } from "../Icon";
import { Badge } from "../ui/index";

export const TopBar = ({ title, subtitle, user, onMenuToggle }) => {
  const [notif, setNotif] = useState(false);
  return (
    <div style={{ height:64, background:"rgba(250,249,255,.92)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(124,58,237,.07)", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 clamp(14px,2.5vw,22px)", position:"sticky", top:0, zIndex:40, gap:8 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, minWidth:0 }}>
        <button onClick={onMenuToggle} className="hamburger-btn"
          style={{ width:36,height:36,borderRadius:9,border:"1px solid rgba(124,58,237,.1)",background:"rgba(255,255,255,.8)",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0 }}>
          <Icon name="dashboard" size={16} color="#7C3AED" />
        </button>
        <div style={{ minWidth:0 }}>
          <h1 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(15px,2.5vw,19px)", fontWeight:800, color:"#1E1B4B", lineHeight:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{title}</h1>
          {subtitle && <p style={{ fontSize:"clamp(10px,1.5vw,11.5px)", color:"#A78BFA", marginTop:1 }}>{subtitle}</p>}
        </div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
        <div style={{ position:"relative" }}>
          <button onClick={() => setNotif(!notif)}
            style={{ width:36,height:36,borderRadius:9,border:"1px solid rgba(124,58,237,.1)",background:"rgba(255,255,255,.8)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",position:"relative" }}>
            <Icon name="bell" size={15} color="#7C3AED" />
            <div style={{ position:"absolute", top:7,right:7,width:6,height:6,borderRadius:"50%",background:"#EF4444",border:"2px solid #FAF9FF" }} />
          </button>
          {notif && (
            <div className="asi" onClick={() => setNotif(false)}
              style={{ position:"absolute", top:"calc(100% + 7px)", right:0, width:"clamp(240px,80vw,280px)", background:"#fff", borderRadius:14, boxShadow:"0 12px 36px rgba(124,58,237,.15)", border:"1px solid rgba(124,58,237,.08)", overflow:"hidden", zIndex:100 }}>
              <div style={{ padding:"11px 15px", borderBottom:"1px solid rgba(124,58,237,.06)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, fontWeight:700, color:"#1E1B4B" }}>Notifikasi</span>
                <Badge color="#7C3AED" bg="rgba(124,58,237,.08)">1 baru</Badge>
              </div>
              <div style={{ padding:"11px 15px" }}>
                <div style={{ padding:"9px 11px", borderRadius:9, background:"rgba(239,68,68,.05)", border:"1px solid rgba(239,68,68,.1)" }}>
                  <div style={{ fontSize:12, fontWeight:600, color:"#1E1B4B", marginBottom:2 }}>⏰ Tugas mendekati deadline</div>
                  <div style={{ fontSize:11, color:"#9CA3AF" }}>Laporan Praktikum Kimia — 3 hari lagi</div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{ width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#7C3AED,#A855F7)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:13,color:"#fff",flexShrink:0 }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </div>
  );
};
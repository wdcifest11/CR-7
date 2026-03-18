import { useState } from "react";
import { Icon } from "../Icon";

export const Sidebar = ({ currentPage, setCurrentPage, user, onLogout, mobileOpen, setMobileOpen }) => {
  const [showLogout, setShowLogout] = useState(false);

  const menu = [
    { id:"dashboard", label:"Dashboard", icon:"dashboard" },
    { id:"tasks",     label:"Tugas",     icon:"tasks"     },
    { id:"calendar",  label:"Kalender",  icon:"calendar"  },
    { id:"notes",     label:"Catatan",   icon:"notes"     },
    { id:"help",      label:"Bantuan",   icon:"help"      },
  ];

  return (
    <>
      <div className={`sidebar${mobileOpen ? " open" : ""}`}>
        {/* Logo row */}
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"4px 8px", marginBottom:32 }}>
          <div style={{ width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7C3AED,#A855F7)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(124,58,237,.3)",flexShrink:0 }}>
            <Icon name="book" size={17} color="#fff" sw={2} />
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:16, color:"#1E1B4B", lineHeight:1 }}>StudyTrack</div>
            <div style={{ fontSize:10, color:"#A78BFA", marginTop:2 }}>Learning Management</div>
          </div>
          {/* Close button — mobile only */}
          <button onClick={() => setMobileOpen(false)} className="hamburger"
            style={{ width:28,height:28,borderRadius:8,border:"1px solid rgba(124,58,237,.1)",background:"rgba(124,58,237,.04)",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0 }}>
            <Icon name="x" size={14} color="#7C3AED" />
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, display:"flex", flexDirection:"column", gap:3 }}>
          <div style={{ fontSize:10, fontWeight:700, color:"#C4B5FD", letterSpacing:".1em", textTransform:"uppercase", padding:"0 10px", marginBottom:8 }}>Menu Utama</div>
          {menu.map(item => {
            const a = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => setCurrentPage(item.id)}
                style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:10, border:"none", background:a?"linear-gradient(135deg,rgba(124,58,237,.1),rgba(168,85,247,.07))":"transparent", color:a?"#7C3AED":"#6B7280", fontWeight:a?600:500, fontSize:14, textAlign:"left", width:"100%", cursor:"pointer", transition:"all .15s", position:"relative" }}
                onMouseEnter={e => { if(!a) e.currentTarget.style.background="rgba(124,58,237,.04)"; }}
                onMouseLeave={e => { if(!a) e.currentTarget.style.background="transparent"; }}>
                <Icon name={item.icon} size={17} color={a?"#7C3AED":"#9CA3AF"} sw={a?2:1.75} />
                {item.label}
                {a && <div style={{ position:"absolute", right:0, top:"50%", transform:"translateY(-50%)", width:3, height:20, borderRadius:2, background:"linear-gradient(180deg,#7C3AED,#A855F7)" }} />}
              </button>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div>
          <div style={{ padding:"14px 12px", borderRadius:12, background:"linear-gradient(135deg,rgba(124,58,237,.06),rgba(168,85,247,.04))", border:"1px solid rgba(124,58,237,.1)", marginBottom:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7C3AED,#A855F7)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:14,color:"#fff",flexShrink:0 }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div style={{ minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#1E1B4B", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{user?.name}</div>
                <div style={{ fontSize:11, color:"#A78BFA", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{user?.jurusan}</div>
              </div>
            </div>
          </div>
          <button onClick={() => setShowLogout(true)}
            style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 12px", borderRadius:10, border:"none", background:"transparent", color:"#EF4444", fontWeight:500, fontSize:13.5, width:"100%", cursor:"pointer", transition:"all .15s" }}
            onMouseEnter={e => e.currentTarget.style.background="rgba(239,68,68,.06)"}
            onMouseLeave={e => e.currentTarget.style.background="transparent"}>
            <Icon name="logout" size={15} color="#EF4444" /> Keluar
          </button>
        </div>
      </div>

      {/* Logout modal */}
      {showLogout && (
        <div className="ai" onClick={() => setShowLogout(false)}
          style={{ position:"fixed", inset:0, background:"rgba(30,27,75,.45)", backdropFilter:"blur(10px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:2000, padding:20 }}>
          <div className="asi" onClick={e => e.stopPropagation()}
            style={{ background:"#fff", borderRadius:24, boxShadow:"0 32px 80px rgba(124,58,237,.22)", width:"100%", maxWidth:400, overflow:"hidden" }}>
            <div style={{ padding:"32px 28px 20px", textAlign:"center" }}>
              <div style={{ width:68,height:68,borderRadius:20,background:"linear-gradient(135deg,rgba(239,68,68,.1),rgba(249,115,22,.08))",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
                <Icon name="logout" size={30} color="#EF4444" sw={1.75} />
              </div>
              <h3 style={{ fontFamily:"'Sora',sans-serif", fontSize:21, fontWeight:800, color:"#1E1B4B", marginBottom:10 }}>Yakin ingin keluar?</h3>
              <p style={{ fontSize:14, color:"#6B7280", lineHeight:1.75, marginBottom:16 }}>Progress tersimpan otomatis. Kamu bisa masuk kembali kapan saja.</p>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"8px 18px", background:"rgba(124,58,237,.06)", borderRadius:100, border:"1px solid rgba(124,58,237,.12)" }}>
                <div style={{ width:26,height:26,borderRadius:8,background:"linear-gradient(135deg,#7C3AED,#A855F7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff" }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div style={{ textAlign:"left" }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#4C1D95" }}>{user?.name}</div>
                  <div style={{ fontSize:11, color:"#A78BFA" }}>{user?.jurusan}</div>
                </div>
              </div>
            </div>
            <div style={{ padding:"4px 28px 28px", display:"flex", flexDirection:"column", gap:10 }}>
              <button onClick={() => { setShowLogout(false); onLogout(); }}
                style={{ width:"100%", padding:"14px 0", borderRadius:13, border:"none", background:"linear-gradient(135deg,#EF4444,#F97316)", color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 6px 20px rgba(239,68,68,.3)", fontFamily:"inherit" }}>
                Ya, Keluar Sekarang
              </button>
              <button onClick={() => setShowLogout(false)}
                style={{ width:"100%", padding:"14px 0", borderRadius:13, border:"1.5px solid rgba(124,58,237,.15)", background:"rgba(255,255,255,.95)", color:"#7C3AED", fontSize:15, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
                Batal 📚
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
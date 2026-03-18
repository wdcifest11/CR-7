import { useState, useEffect } from "react";
import { Icon } from "../Icon";
import { Btn } from "../ui/Btn";

export const LandingPage = ({ onStart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const features = [
    { icon: "tasks",    title: "Task Management",     desc: "Kelola tugas dengan prioritas, deadline & status tracking yang visual dan intuitif.",           color: "#7C3AED", grad: "linear-gradient(135deg,#EDE9FE,#F5F3FF)" },
    { icon: "calendar", title: "Smart Calendar",      desc: "Deadline tersaji dalam kalender bulanan interaktif dengan highlight warna prioritas.",           color: "#06B6D4", grad: "linear-gradient(135deg,#E0F2FE,#F0F9FF)" },
    { icon: "notes",    title: "Rich Notes",          desc: "Catat materi dengan fitur pin, kategori, & pencarian cepat yang selalu dalam jangkauan.",        color: "#A855F7", grad: "linear-gradient(135deg,#F3E8FF,#FAF5FF)" },
    { icon: "trend",    title: "Analytics Real-Time", desc: "Dashboard produktivitas yang memperlihatkan pola belajar & progresmu setiap hari.",              color: "#10B981", grad: "linear-gradient(135deg,#D1FAE5,#F0FDF9)" },
  ];
  const steps = [
    { no: "01", icon: "user",  title: "Daftar Gratis",  desc: "Buat akun dalam 30 detik, tanpa kartu kredit.",               color: "#7C3AED" },
    { no: "02", icon: "tasks", title: "Input Tugasmu",  desc: "Tambahkan tugas, set deadline & prioritas dengan mudah.",      color: "#A855F7" },
    { no: "03", icon: "trend", title: "Pantau Progres", desc: "Lihat semua perkembanganmu lewat dashboard real-time.",        color: "#06B6D4" },
  ];
  const testimonials = [
    { name: "Budi Santoso",   role: "Teknik Informatika '23", text: "Sejak pakai StudyTrack tidak ada tugas yang terlewat. Nilai semester ini naik drastis!", init: "BS", c: "#7C3AED" },
    { name: "Siti Nurhaliza", role: "Desain Produk '24",      text: "UI-nya bersih dan enak banget. Saya lebih produktif 2× lipat sejak awal semester.",     init: "SN", c: "#06B6D4" },
    { name: "Eko Prasetyo",   role: "Manajemen Bisnis '23",   text: "Fitur analytics-nya keren — bisa lihat persis di mana waktu belajarku paling efektif.", init: "EP", c: "#10B981" },
  ];
  const brands = [
    "Universitas Indonesia","ITB","Unpad","UGM","ITS","UNDIP","Binus","Telkom University",
    "Universitas Indonesia","ITB","Unpad","UGM","ITS","UNDIP","Binus","Telkom University",
  ];

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setNavOpen(false); };

  return (
    <div style={{ minHeight: "100vh", background: "#FAF9FF", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif" }}>
      <style>{`
        /* ── Responsive layout classes ── */
        .ln-links    { display: flex; gap: 32px; }
        .ln-masuk    { display: inline-block; }
        .ln-burger   { display: none !important; }
        .ln-drawer   { display: none; }

        .lp-section  { padding: clamp(60px,8vw,110px) clamp(20px,5vw,48px); }
        .lp-hero     { padding: clamp(90px,12vw,100px) clamp(20px,5vw,48px) clamp(60px,8vw,80px); }

        .lp-feat-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
        .lp-steps-grid  { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px; margin-bottom: 40px; }
        .lp-step-arrow  { display: flex; }
        .lp-testi-grid  { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 22px; }
        .lp-footer-grid { display: grid; grid-template-columns: 2.2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 60px; }
        .lp-footer-nl   { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 18px; }
        .lp-footer-bot  { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }

        .lp-stats       { display: flex; margin-top: clamp(40px,6vw,64px); padding-top: clamp(24px,4vw,46px); border-top: 1px solid rgba(124,58,237,.1); }
        .lp-stat-item   { flex: 1; text-align: center; padding: 0 20px; border-right: 1px solid rgba(124,58,237,.1); }
        .lp-stat-item:last-child { border-right: none; }
        .lp-badges      { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 40px; }

        /* ── Tablet ≤1024px ── */
        @media (max-width: 1024px) {
          .lp-testi-grid  { grid-template-columns: 1fr 1fr; }
          .lp-footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
        }

        /* ── Mobile ≤768px ── */
        @media (max-width: 768px) {
          .ln-links    { display: none !important; }
          .ln-masuk    { display: none !important; }
          .ln-burger   { display: flex !important; }
          .ln-drawer   { display: flex; flex-direction: column; position: fixed; top: 64px; left: 0; right: 0;
                         background: rgba(250,249,255,.97); backdrop-filter: blur(20px);
                         border-bottom: 1px solid rgba(124,58,237,.1); padding: 12px 20px 20px; z-index: 99;
                         animation: lnSlide .2s ease; }
          @keyframes lnSlide { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }

          .lp-feat-grid   { grid-template-columns: 1fr; }
          .lp-steps-grid  { grid-template-columns: 1fr; }
          .lp-step-arrow  { display: none !important; }
          .lp-testi-grid  { grid-template-columns: 1fr; }
          .lp-footer-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
          .lp-footer-nl   { flex-direction: column; align-items: flex-start; }
          .lp-footer-nl-input { width: 100% !important; }
          .lp-footer-bot  { flex-direction: column; text-align: center; }
          .lp-badges      { display: none; }
        }

        /* ── Small ≤480px ── */
        @media (max-width: 480px) {
          .lp-footer-grid { grid-template-columns: 1fr; }
          .lp-stats       { flex-wrap: wrap; justify-content: center; gap: 16px; border-top: none; padding-top: 24px; }
          .lp-stat-item   { border-right: none; min-width: 100px; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, height:64, padding:"0 clamp(16px,5vw,48px)", display:"flex", alignItems:"center", justifyContent:"space-between", background: scrolled ? "rgba(250,249,255,.9)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(124,58,237,.08)" : "none", transition:"all .3s ease" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#7C3AED,#A855F7)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 14px rgba(124,58,237,.35)" }}>
            <Icon name="book" size={17} color="#fff" sw={2} />
          </div>
          <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:18, color:"#1E1B4B" }}>StudyTrack</span>
        </div>

        {/* Desktop links */}
        <div className="ln-links">
          {["Fitur","Proses","Testimoni","FAQ"].map((n) => (
            <button key={n} onClick={() => scrollTo(n.toLowerCase())}
              style={{ fontSize:14, fontWeight:500, color:"#6B7280", background:"none", border:"none", cursor:"pointer", transition:"color .15s", fontFamily:"inherit" }}
              onMouseEnter={(e) => (e.target.style.color = "#7C3AED")}
              onMouseLeave={(e) => (e.target.style.color = "#6B7280")}>{n}</button>
          ))}
        </div>

        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <button onClick={onStart} className="ln-masuk"
            style={{ padding:"8px 16px", borderRadius:9, border:"none", background:"transparent", fontSize:14, fontWeight:600, color:"#7C3AED", cursor:"pointer", fontFamily:"inherit" }}>
            Masuk
          </button>
          <Btn onClick={onStart} size="sm" style={{ borderRadius:100, padding:"8px 20px", whiteSpace:"nowrap" }}>Mulai Gratis →</Btn>
          {/* Hamburger — mobile only */}
          <button onClick={() => setNavOpen(!navOpen)} className="ln-burger"
            style={{ width:36, height:36, borderRadius:9, border:"1px solid rgba(124,58,237,.15)", background:"rgba(255,255,255,.8)", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Icon name="dashboard" size={16} color="#7C3AED" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {navOpen && (
        <div className="ln-drawer">
          {["Fitur","Proses","Testimoni","FAQ"].map((n) => (
            <button key={n} onClick={() => scrollTo(n.toLowerCase())}
              style={{ padding:"13px 14px", borderRadius:10, border:"none", background:"none", fontSize:15, fontWeight:600, color:"#1E1B4B", textAlign:"left", cursor:"pointer", fontFamily:"inherit" }}>{n}</button>
          ))}
          <div style={{ display:"flex", gap:8, marginTop:10, paddingTop:14, borderTop:"1px solid rgba(124,58,237,.1)" }}>
            <button onClick={onStart} style={{ flex:1, padding:11, borderRadius:10, border:"1.5px solid rgba(124,58,237,.2)", background:"transparent", fontSize:14, fontWeight:600, color:"#7C3AED", cursor:"pointer", fontFamily:"inherit" }}>Masuk</button>
            <Btn onClick={onStart} full size="md" style={{ borderRadius:10 }}>Mulai Gratis</Btn>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="lp-hero" style={{ minHeight:"100vh", position:"relative", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(160deg,#FAF9FF 0%,#EDE9FE 28%,#F0F9FF 56%,#FDF4FF 80%,#FAF9FF 100%)" }} />
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(124,58,237,.07) 1px,transparent 1px)", backgroundSize:"30px 30px", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"5%", left:"-8%", width:"clamp(260px,40vw,520px)", height:"clamp(260px,40vw,520px)", background:"radial-gradient(circle,rgba(168,85,247,.18) 0%,transparent 68%)", filter:"blur(50px)", animation:"drift 18s ease-in-out infinite", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"8%", right:"-6%", width:"clamp(200px,35vw,440px)", height:"clamp(200px,35vw,440px)", background:"radial-gradient(circle,rgba(6,182,212,.14) 0%,transparent 68%)", filter:"blur(40px)", animation:"drift 13s ease-in-out infinite reverse", pointerEvents:"none" }} />

        <div style={{ position:"relative", zIndex:1, maxWidth:800, textAlign:"center", width:"100%" }}>
          {/* Badge */}
          <div className="au" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"7px 18px", background:"rgba(255,255,255,.75)", border:"1px solid rgba(124,58,237,.18)", borderRadius:100, marginBottom:"clamp(20px,4vw,34px)", backdropFilter:"blur(14px)", boxShadow:"0 4px 20px rgba(124,58,237,.1)" }}>
            <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:20, height:20, borderRadius:"50%", background:"linear-gradient(135deg,#7C3AED,#A855F7)" }}><Icon name="star" size={10} color="#fff" sw={2} /></span>
            <span style={{ fontSize:"clamp(10px,2vw,12.5px)", fontWeight:700, color:"#7C3AED", letterSpacing:".02em" }}>Platform Belajar #1 untuk Mahasiswa Indonesia</span>
            <span style={{ fontSize:11, fontWeight:600, color:"#C4B5FD", padding:"2px 8px", background:"rgba(124,58,237,.08)", borderRadius:100 }}>Baru</span>
          </div>

          {/* Headline */}
          <div className="au" style={{ animationDelay:"70ms" }}>
            <h1 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(34px,9vw,70px)", fontWeight:800, lineHeight:1.05, letterSpacing:"-.035em", color:"#1E1B4B", marginBottom:"clamp(14px,3vw,22px)" }}>
              Belajar Lebih{" "}
              <span style={{ background:"linear-gradient(135deg,#7C3AED 0%,#A855F7 45%,#06B6D4 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", backgroundSize:"200% auto", animation:"gradMove 5s ease infinite" }}>Cerdas</span>
              ,<br />Raih Lebih Tinggi
            </h1>
          </div>

          <p className="au" style={{ animationDelay:"130ms", fontSize:"clamp(14px,2.5vw,18px)", color:"#6B7280", lineHeight:1.8, maxWidth:540, margin:"0 auto clamp(24px,4vw,46px)" }}>
            Satu platform terpadu untuk tugas, catatan, dan kalender akademis — dirancang khusus untuk produktivitas mahasiswa modern.
          </p>

          {/* CTA buttons */}
          <div className="au" style={{ animationDelay:"190ms", display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <Btn onClick={onStart} size="lg" style={{ borderRadius:14, padding:"clamp(11px,2vw,15px) clamp(20px,4vw,38px)", fontSize:"clamp(14px,2vw,16px)", boxShadow:"0 10px 32px rgba(124,58,237,.4)" }}>
              <Icon name="zap" size={18} color="#fff" sw={2} /> Mulai Gratis Sekarang
            </Btn>
            <button onClick={onStart}
              style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"clamp(11px,2vw,15px) clamp(14px,3vw,28px)", borderRadius:14, border:"1.5px solid rgba(124,58,237,.2)", background:"rgba(255,255,255,.75)", fontSize:"clamp(13px,2vw,16px)", fontWeight:600, color:"#7C3AED", cursor:"pointer", backdropFilter:"blur(12px)", transition:"all .15s", fontFamily:"inherit" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.95)"; e.currentTarget.style.borderColor = "rgba(124,58,237,.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.75)"; e.currentTarget.style.borderColor = "rgba(124,58,237,.2)"; }}>
              Lihat Demo <Icon name="arrR" size={16} color="#7C3AED" />
            </button>
          </div>

          {/* Floating badges — hidden on mobile via CSS */}
          <div className="au lp-badges" style={{ animationDelay:"250ms" }}>
            {[
              { icon:"tasks",  label:"Task Smart", color:"#7C3AED", bg:"rgba(124,58,237,.07)", delay:"0s"   },
              { icon:"award",  label:"Sertifikat", color:"#F59E0B", bg:"rgba(245,158,11,.07)", delay:".4s"  },
              { icon:"shield", label:"Data Aman",  color:"#10B981", bg:"rgba(16,185,129,.07)", delay:".8s"  },
              { icon:"zap",    label:"Offline OK",  color:"#06B6D4", bg:"rgba(6,182,212,.07)",  delay:"1.2s" },
            ].map((b, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 16px", background:"rgba(255,255,255,.82)", border:"1px solid rgba(124,58,237,.1)", borderRadius:100, backdropFilter:"blur(14px)", boxShadow:"0 2px 14px rgba(124,58,237,.07)", animation:`floatB 4s ease-in-out infinite`, animationDelay:b.delay }}>
                <div style={{ width:24, height:24, borderRadius:7, background:b.bg, display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name={b.icon} size={13} color={b.color} /></div>
                <span style={{ fontSize:12.5, fontWeight:700, color:"#4C1D95" }}>{b.label}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="au lp-stats" style={{ animationDelay:"310ms" }}>
            {[["600+","Kelas Tersedia"],["128k","Siswa Aktif"],["98%","Kepuasan"],["4.9★","Rating"]].map(([n, l]) => (
              <div key={l} className="lp-stat-item">
                <div style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(20px,4vw,28px)", fontWeight:800, background:"linear-gradient(135deg,#7C3AED,#A855F7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>{n}</div>
                <div style={{ fontSize:"clamp(10px,1.5vw,12px)", color:"#9CA3AF", marginTop:3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background:"linear-gradient(90deg,rgba(237,233,254,.6),rgba(240,249,255,.6))", borderTop:"1px solid rgba(124,58,237,.07)", borderBottom:"1px solid rgba(124,58,237,.07)", padding:"18px 0", overflow:"hidden" }}>
        <div style={{ display:"flex", animation:"marquee 28s linear infinite", whiteSpace:"nowrap" }}>
          {brands.map((b, i) => (
            <span key={i} style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"0 clamp(16px,3vw,36px)", fontSize:"clamp(11px,1.5vw,13.5px)", fontWeight:700, color:"#A78BFA" }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"rgba(124,58,237,.3)", display:"inline-block" }} />{b}
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section id="fitur" className="lp-section" style={{ background:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-180, right:-120, width:560, height:560, borderRadius:"50%", background:"radial-gradient(circle,rgba(168,85,247,.06) 0%,transparent 70%)", filter:"blur(60px)", pointerEvents:"none" }} />
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"clamp(40px,6vw,72px)" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"5px 16px", background:"linear-gradient(135deg,rgba(124,58,237,.07),rgba(168,85,247,.07))", border:"1px solid rgba(124,58,237,.13)", borderRadius:100, marginBottom:20 }}>
              <Icon name="star" size={13} color="#7C3AED" />
              <span style={{ fontSize:11.5, fontWeight:700, color:"#7C3AED", letterSpacing:".07em", textTransform:"uppercase" }}>Fitur Unggulan</span>
            </div>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(26px,5vw,44px)", fontWeight:800, color:"#1E1B4B", letterSpacing:"-.025em", marginBottom:14 }}>
              Semua yang kamu butuhkan,<br /><span className="gt">dalam satu tempat</span>
            </h2>
            <p style={{ fontSize:"clamp(13px,2vw,16px)", color:"#9CA3AF", maxWidth:460, margin:"0 auto" }}>Platform terpadu yang memaksimalkan performa akademis kamu setiap hari</p>
          </div>
          <div className="lp-feat-grid">
            {features.map((f, i) => (
              <div key={i} className="ch" style={{ padding:"clamp(22px,3vw,36px)", borderRadius:24, background:f.grad, border:"1px solid rgba(124,58,237,.08)", position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:-40, right:-40, width:130, height:130, borderRadius:"50%", background:`${f.color}10`, pointerEvents:"none" }} />
                <div style={{ width:54, height:54, borderRadius:16, background:"rgba(255,255,255,.9)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"clamp(14px,2.5vw,22px)", boxShadow:"0 4px 16px rgba(0,0,0,.06)" }}>
                  <Icon name={f.icon} size={24} color={f.color} sw={1.75} />
                </div>
                <h3 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(15px,2vw,19px)", fontWeight:700, color:"#1E1B4B", marginBottom:10 }}>{f.title}</h3>
                <p style={{ fontSize:"clamp(12.5px,1.5vw,14.5px)", color:"#6B7280", lineHeight:1.8 }}>{f.desc}</p>
                <div style={{ position:"absolute", bottom:0, left:0, height:3, width:"40%", background:`linear-gradient(90deg,${f.color},transparent)`, borderRadius:"0 4px 0 0" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="proses" className="lp-section" style={{ background:"linear-gradient(170deg,#F5F3FF 0%,#EDE9FE 35%,#E0F2FE 70%,#F0FDF9 100%)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(124,58,237,.055) 1px,transparent 1px)", backgroundSize:"26px 26px", pointerEvents:"none" }} />
        <div style={{ maxWidth:920, margin:"0 auto", position:"relative" }}>
          <div style={{ textAlign:"center", marginBottom:"clamp(40px,6vw,72px)" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"5px 16px", background:"rgba(255,255,255,.7)", border:"1px solid rgba(124,58,237,.15)", borderRadius:100, marginBottom:20, backdropFilter:"blur(12px)" }}>
              <span style={{ fontSize:14 }}>📍</span>
              <span style={{ fontSize:11.5, fontWeight:700, color:"#7C3AED", letterSpacing:".07em", textTransform:"uppercase" }}>Langkah Mudah</span>
            </div>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(26px,5vw,44px)", fontWeight:800, color:"#1E1B4B", letterSpacing:"-.025em" }}>
              Mulai produktif dalam <span className="gt">3 langkah</span>
            </h2>
          </div>
          <div className="lp-steps-grid">
            {steps.map((s, i) => (
              <div key={i} style={{ position:"relative" }}>
                <div className="ch" style={{ padding:"clamp(22px,3vw,36px) clamp(18px,2.5vw,28px)", borderRadius:22, background:"rgba(255,255,255,.78)", border:"1px solid rgba(124,58,237,.1)", backdropFilter:"blur(20px)", boxShadow:"0 4px 24px rgba(124,58,237,.07)", textAlign:"center", position:"relative", overflow:"hidden" }}>
                  <div style={{ position:"absolute", top:-10, right:10, fontFamily:"'Sora',sans-serif", fontSize:"clamp(48px,8vw,80px)", fontWeight:900, color:"rgba(124,58,237,.05)", lineHeight:1, pointerEvents:"none", userSelect:"none" }}>{s.no}</div>
                  <div style={{ width:58, height:58, borderRadius:16, background:`linear-gradient(135deg,${s.color},${s.color}CC)`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto clamp(14px,2.5vw,20px)", boxShadow:`0 8px 24px ${s.color}40` }}>
                    <Icon name={s.icon} size={26} color="#fff" sw={1.75} />
                  </div>
                  <div style={{ fontSize:11, fontWeight:800, color:s.color, letterSpacing:".1em", marginBottom:8 }}>{s.no}</div>
                  <h3 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(14px,2vw,17px)", fontWeight:700, color:"#1E1B4B", marginBottom:8 }}>{s.title}</h3>
                  <p style={{ fontSize:"clamp(12px,1.5vw,13.5px)", color:"#6B7280", lineHeight:1.7 }}>{s.desc}</p>
                </div>
                {i < 2 && (
                  <div className="lp-step-arrow" style={{ position:"absolute", top:"50%", right:-14, transform:"translateY(-50%)", zIndex:10, width:28, height:28, borderRadius:"50%", background:"linear-gradient(135deg,#7C3AED,#A855F7)", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 12px rgba(124,58,237,.35)" }}>
                    <Icon name="arrR" size={13} color="#fff" sw={2.5} />
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Bottom banner */}
          <div style={{ padding:"clamp(18px,3vw,26px) clamp(18px,4vw,36px)", borderRadius:20, background:"linear-gradient(135deg,#7C3AED,#A855F7,#06B6D4)", backgroundSize:"200% 200%", animation:"gradMove 6s ease infinite", display:"flex", justifyContent:"space-around", alignItems:"center", flexWrap:"wrap", gap:20, boxShadow:"0 12px 40px rgba(124,58,237,.3)" }}>
            {[["✓","Fleksibel","Belajar kapan & di mana saja"],["✓","Interaktif","Praktik langsung dengan tugas nyata"],["✓","Tersertifikasi","Sertifikat diakui industri"]].map(([ic, t, d], i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:14 }}>{ic}</div>
                <div>
                  <div style={{ fontSize:"clamp(12px,1.5vw,13.5px)", fontWeight:700, color:"#fff" }}>{t}</div>
                  <div style={{ fontSize:"clamp(11px,1.3vw,12px)", color:"rgba(255,255,255,.72)" }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimoni" className="lp-section" style={{ background:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-100, left:"50%", transform:"translateX(-50%)", width:700, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(168,85,247,.06) 0%,transparent 70%)", filter:"blur(50px)", pointerEvents:"none" }} />
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"clamp(40px,6vw,72px)" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"5px 16px", background:"linear-gradient(135deg,rgba(245,158,11,.08),rgba(244,63,94,.06))", border:"1px solid rgba(245,158,11,.2)", borderRadius:100, marginBottom:20 }}>
              <span style={{ fontSize:14 }}>⭐</span>
              <span style={{ fontSize:11.5, fontWeight:700, color:"#D97706", letterSpacing:".07em", textTransform:"uppercase" }}>Kata Mereka</span>
            </div>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(26px,5vw,44px)", fontWeight:800, color:"#1E1B4B", letterSpacing:"-.025em" }}>Dipercaya ribuan mahasiswa</h2>
          </div>
          <div className="lp-testi-grid stagger">
            {testimonials.map((t, i) => (
              <div key={i} className="au ch" style={{ padding:"clamp(20px,3vw,30px) clamp(18px,2.5vw,28px)", borderRadius:22, background:"linear-gradient(160deg,#FAF9FF,#fff)", border:"1px solid rgba(124,58,237,.08)", boxShadow:"0 2px 14px rgba(124,58,237,.05)" }}>
                <div style={{ display:"flex", gap:2, marginBottom:16 }}>{[...Array(5)].map((_, si) => <span key={si} style={{ color:"#F59E0B", fontSize:14 }}>★</span>)}</div>
                <p style={{ fontSize:"clamp(13px,1.5vw,14.5px)", color:"#374151", lineHeight:1.8, marginBottom:22, fontStyle:"italic" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12, paddingTop:16, borderTop:"1px solid rgba(124,58,237,.07)" }}>
                  <div style={{ width:42, height:42, borderRadius:12, background:`linear-gradient(135deg,${t.c}20,${t.c}40)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:t.c, flexShrink:0 }}>{t.init}</div>
                  <div>
                    <div style={{ fontSize:13.5, fontWeight:700, color:"#1E1B4B" }}>{t.name}</div>
                    <div style={{ fontSize:12, color:"#9CA3AF" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="lp-section" style={{ background:"linear-gradient(170deg,#FAF9FF 0%,#F5F3FF 40%,#EDE9FE 70%,#E0F2FE 100%)", position:"relative" }}>
        <div style={{ maxWidth:660, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"clamp(36px,5vw,60px)" }}>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(26px,5vw,44px)", fontWeight:800, color:"#1E1B4B", letterSpacing:"-.025em", marginBottom:12 }}>Pertanyaan Umum</h2>
            <p style={{ fontSize:"clamp(13px,2vw,15px)", color:"#9CA3AF" }}>Ada yang ingin ditanyakan? Kami siap membantu.</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              ["Apakah StudyTrack gratis?",     "Ya, sepenuhnya gratis untuk semua fitur utama. Tidak ada biaya tersembunyi atau langganan wajib."],
              ["Apakah data saya aman?",         "Data disimpan lokal di browser kamu menggunakan localStorage. Tidak ada data yang dikirim ke server eksternal."],
              ["Bisa digunakan tanpa internet?", "Ya! Semua fitur bekerja penuh secara offline. Perfect untuk belajar di mana saja."],
              ["Ada fitur kolaborasi?",          "Fitur kolaborasi tim sedang dalam pengembangan dan akan hadir di versi berikutnya."],
            ].map(([q, a], i) => (
              <details key={i} style={{ background:"rgba(255,255,255,.82)", borderRadius:14, border:"1px solid rgba(124,58,237,.1)", overflow:"hidden", backdropFilter:"blur(12px)" }}>
                <summary style={{ padding:"clamp(14px,2vw,18px) clamp(16px,3vw,22px)", fontWeight:600, fontSize:"clamp(13px,2vw,14.5px)", color:"#1E1B4B", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", transition:"background .15s" }}
                  onMouseEnter={(e) => (e.currentTarget.parentElement.style.background = "rgba(255,255,255,.96)")}
                  onMouseLeave={(e) => (e.currentTarget.parentElement.style.background = "rgba(255,255,255,.82)")}>
                  {q}
                  <span style={{ width:26, height:26, borderRadius:8, background:"rgba(124,58,237,.08)", display:"inline-flex", alignItems:"center", justifyContent:"center", color:"#7C3AED", fontSize:18, lineHeight:1, flexShrink:0, marginLeft:12 }}>+</span>
                </summary>
                <div style={{ padding:"0 clamp(16px,3vw,22px) clamp(14px,2vw,18px)", fontSize:"clamp(12px,1.5vw,14px)", color:"#6B7280", lineHeight:1.75 }}>{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="lp-section" style={{ background:"linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 40%,#E0F2FE 100%)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(700px,90vw)", height:500, borderRadius:"50%", background:"radial-gradient(ellipse,rgba(124,58,237,.1) 0%,transparent 70%)", filter:"blur(60px)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(124,58,237,.055) 1px,transparent 1px)", backgroundSize:"24px 24px", pointerEvents:"none" }} />
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center", position:"relative" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"8px 18px", background:"rgba(255,255,255,.8)", border:"1px solid rgba(124,58,237,.2)", borderRadius:100, marginBottom:"clamp(20px,4vw,30px)", backdropFilter:"blur(14px)", boxShadow:"0 4px 20px rgba(124,58,237,.1)" }}>
            <span style={{ fontSize:15 }}>🎯</span>
            <span style={{ fontSize:"clamp(11px,1.5vw,13px)", fontWeight:700, color:"#7C3AED" }}>Jangan lewatkan kesempatan ini</span>
          </div>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(28px,7vw,54px)", fontWeight:800, color:"#1E1B4B", letterSpacing:"-.03em", lineHeight:1.1, marginBottom:18 }}>
            Siap belajar lebih cerdas<br /><span className="gt">& efisien hari ini?</span>
          </h2>
          <p style={{ fontSize:"clamp(13px,2vw,17px)", color:"#6B7280", lineHeight:1.75, maxWidth:500, margin:"0 auto clamp(28px,5vw,46px)" }}>
            Bergabung dengan ribuan mahasiswa yang sudah mentransformasi cara belajar mereka bersama StudyTrack.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <Btn onClick={onStart} size="lg" style={{ borderRadius:14, padding:"clamp(13px,2vw,16px) clamp(22px,4vw,42px)", fontSize:"clamp(14px,2vw,16.5px)", boxShadow:"0 12px 36px rgba(124,58,237,.38)" }}>
              <Icon name="zap" size={18} color="#fff" sw={2} /> Mulai Belajar Gratis
            </Btn>
            <button onClick={onStart}
              style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"clamp(13px,2vw,16px) clamp(18px,3vw,30px)", borderRadius:14, border:"1.5px solid rgba(124,58,237,.25)", background:"rgba(255,255,255,.75)", fontSize:"clamp(14px,2vw,16.5px)", fontWeight:600, color:"#7C3AED", cursor:"pointer", backdropFilter:"blur(12px)", transition:"all .15s", fontFamily:"inherit" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.96)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.75)")}>
              Hubungi Kami <Icon name="arrR" size={16} color="#7C3AED" />
            </button>
          </div>
          <p style={{ fontSize:"clamp(11px,1.5vw,12.5px)", color:"#C4B5FD", marginTop:22, fontWeight:500 }}>✓ Tidak perlu kartu kredit &nbsp;·&nbsp; ✓ Akses instan &nbsp;·&nbsp; ✓ Batalkan kapan saja</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:"linear-gradient(160deg,#EDE9FE 0%,#E9D5FF 30%,#DDD6FE 60%,#C4B5FD 100%)", borderTop:"1px solid rgba(124,58,237,.12)", padding:"clamp(40px,6vw,72px) clamp(20px,5vw,48px) 36px" }}>
        <div style={{ maxWidth:1000, margin:"0 auto" }}>
          <div className="lp-footer-grid">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
                <div style={{ width:40, height:40, borderRadius:12, background:"linear-gradient(135deg,#7C3AED,#A855F7)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 16px rgba(124,58,237,.35)" }}>
                  <Icon name="book" size={19} color="#fff" sw={2} />
                </div>
                <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:20, color:"#3B0764" }}>StudyTrack</span>
              </div>
              <p style={{ fontSize:"clamp(12px,1.5vw,14px)", color:"#6D28D9", lineHeight:1.8, maxWidth:260, marginBottom:26, opacity:0.8 }}>Platform manajemen belajar terbaik untuk mahasiswa Indonesia — produktif, terorganisir, dan sukses.</p>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {[["f"],["𝕏"],["in"],["ig"]].map(([ic], i) => (
                  <button key={i} aria-label={`Social media ${i+1}`}
                    style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,.35)", border:"1px solid rgba(255,255,255,.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:"#5B21B6", transition:"all .15s", backdropFilter:"blur(8px)", cursor:"pointer", fontFamily:"inherit" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background="rgba(255,255,255,.6)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background="rgba(255,255,255,.35)"; e.currentTarget.style.transform="none"; }}>
                    {ic}
                  </button>
                ))}
              </div>
            </div>
            {[
              { title:"Produk",     links:["Tugas","Kalender","Catatan","Analitik"] },
              { title:"Perusahaan", links:["Tentang Kami","Blog","Karir","Kontak"] },
              { title:"Legal",      links:["Privacy Policy","Terms of Service","Cookies","Security"] },
            ].map((col, i) => (
              <div key={i}>
                <div style={{ fontSize:11.5, fontWeight:800, color:"#4C1D95", letterSpacing:".08em", textTransform:"uppercase", marginBottom:18 }}>{col.title}</div>
                <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:11 }}>
                  {col.links.map((l) => (
                    <li key={l}>
                      <button onClick={() => {}} style={{ fontSize:"clamp(12px,1.5vw,14px)", color:"#6D28D9", opacity:0.75, transition:"all .15s", background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"inherit" }}
                        onMouseEnter={(e) => { e.target.style.opacity="1"; e.target.style.color="#4C1D95"; }}
                        onMouseLeave={(e) => { e.target.style.opacity=".75"; e.target.style.color="#6D28D9"; }}>{l}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div style={{ padding:"clamp(16px,3vw,26px) clamp(18px,3vw,34px)", borderRadius:18, background:"rgba(255,255,255,.4)", border:"1px solid rgba(255,255,255,.5)", backdropFilter:"blur(20px)", marginBottom:"clamp(28px,4vw,44px)", boxShadow:"0 4px 24px rgba(124,58,237,.08)" }}>
            <div className="lp-footer-nl">
              <div>
                <div style={{ fontSize:"clamp(13px,1.5vw,15px)", fontWeight:700, color:"#3B0764", marginBottom:4 }}>Dapatkan update terbaru 📬</div>
                <div style={{ fontSize:"clamp(11px,1.3vw,13px)", color:"#6D28D9", opacity:0.75 }}>Tips belajar & fitur baru langsung ke emailmu</div>
              </div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", width:"100%", maxWidth:420 }}>
                <input placeholder="email@student.ac.id" className="lp-footer-nl-input"
                  style={{ flex:1, minWidth:140, padding:"10px 16px", borderRadius:10, border:"1.5px solid rgba(124,58,237,.2)", background:"rgba(255,255,255,.75)", fontSize:13.5, fontFamily:"inherit", color:"#3B0764", outline:"none", backdropFilter:"blur(8px)" }} />
                <Btn size="md" style={{ borderRadius:10, background:"linear-gradient(135deg,#5B21B6,#7C3AED)", boxShadow:"0 4px 14px rgba(91,33,182,.4)", whiteSpace:"nowrap" }}>Subscribe</Btn>
              </div>
            </div>
          </div>

          <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(124,58,237,.2),transparent)", marginBottom:28 }} />
          <div className="lp-footer-bot">
            <p style={{ fontSize:"clamp(11px,1.5vw,13px)", color:"#6D28D9", opacity:0.7 }}>© 2026 StudyTrack. All rights reserved. Made with ♥ for Indonesian students.</p>
            <div style={{ display:"flex", gap:"clamp(12px,2vw,22px)", flexWrap:"wrap", justifyContent:"center" }}>
              {["Privacy Policy","Terms of Service","Cookie Settings"].map((l) => (
                <button key={l} onClick={() => {}} style={{ fontSize:"clamp(11px,1.3vw,12.5px)", color:"#7C3AED", opacity:0.75, transition:"all .15s", fontWeight:500, background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"inherit" }}
                  onMouseEnter={(e) => (e.target.style.opacity="1")}
                  onMouseLeave={(e) => (e.target.style.opacity=".75")}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
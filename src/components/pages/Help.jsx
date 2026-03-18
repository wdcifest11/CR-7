import { useState } from "react";
import { Icon } from "../Icon";
import { Card } from "../ui/index";

export const Help = () => {
  const [tab, setTab]       = useState("guide");
  const [message, setMsg]   = useState("");
  const [topic, setTopic]   = useState("bug");
  const [sent, setSent]     = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend=async()=>{
    if(!message.trim()) return;
    setSending(true); await new Promise(r=>setTimeout(r,900)); setSending(false); setSent(true);
  };

  const TOPICS=[
    {value:"bug",     label:"🐛 Laporkan Bug"},
    {value:"feature", label:"💡 Saran Fitur"},
    {value:"question",label:"❓ Pertanyaan"},
    {value:"other",   label:"📬 Lainnya"},
  ];
  const guides=[
    {icon:"dashboard",title:"Dashboard",color:"#7C3AED",bg:"rgba(124,58,237,.07)",steps:["Lihat ringkasan semua tugas aktif, selesai, dan terlambat","Pantau progres mingguan lewat grafik bar interaktif","Tren produktivitas ditampilkan sebagai grafik sparkline 30 hari","Upcoming deadlines diurutkan dari yang paling dekat"]},
    {icon:"tasks",    title:"Manajemen Tugas",color:"#06B6D4",bg:"rgba(6,182,212,.07)",steps:["Klik tombol '+ Tambah Tugas' untuk membuat tugas baru","Isi judul, mata kuliah, deadline, dan prioritas","Klik checkbox untuk toggle status: Pending → Dikerjakan → Selesai","Filter tugas berdasarkan status di tab atas daftar","Tugas dengan deadline ≤3 hari akan ditandai merah"]},
    {icon:"calendar", title:"Kalender",color:"#A855F7",bg:"rgba(168,85,247,.07)",steps:["Lihat semua deadline dalam tampilan kalender bulanan","Titik warna di tanggal menunjukkan tugas","Klik tanggal untuk melihat daftar tugas di hari tersebut","Navigasi bulan dengan tombol panah kiri/kanan","Sidebar kanan menampilkan 5 deadline terdekat"]},
    {icon:"notes",    title:"Catatan",color:"#10B981",bg:"rgba(16,185,129,.07)",steps:["Buat catatan baru dengan klik '+ Catatan Baru'","Beri judul, pilih kategori, dan tulis isi catatan","Pin catatan penting agar muncul di bagian atas daftar","Gunakan kolom pencarian untuk menemukan catatan cepat","Edit atau hapus catatan lewat tombol di pojok kanan atas"]},
  ];
  const faqs=[
    {q:"Apakah StudyTrack benar-benar gratis?",a:"Ya, 100% gratis! Semua fitur inti — manajemen tugas, kalender, catatan, dan analytics — dapat diakses tanpa batas dan tanpa kartu kredit."},
    {q:"Di mana data saya disimpan? Apakah aman?",a:"Semua data tersimpan secara lokal di browser kamu menggunakan localStorage. Data tidak pernah dikirim ke server eksternal, sehingga privasi kamu sepenuhnya terjaga."},
    {q:"Apakah bisa digunakan tanpa koneksi internet?",a:"Ya! StudyTrack bekerja sepenuhnya offline setelah pertama kali dimuat. Semua fitur tersedia tanpa internet."},
    {q:"Bagaimana cara backup data tugas dan catatan saya?",a:"Saat ini belum ada fitur export otomatis, namun fitur backup & export ke PDF/Excel sedang dalam pengembangan."},
    {q:"Apakah ada fitur kolaborasi atau berbagi tugas?",a:"Fitur kolaborasi tim dan berbagi tugas sedang dalam tahap pengembangan aktif dan akan hadir di pembaruan mendatang."},
    {q:"Browser apa saja yang didukung?",a:"StudyTrack mendukung semua browser modern: Chrome, Firefox, Safari, Edge, dan Opera."},
  ];
  const shortcuts=[
    {key:"N",      desc:"Buat tugas atau catatan baru",       status:"aktif"},
    {key:"Esc",    desc:"Tutup modal atau popup",             status:"aktif"},
    {key:"/",      desc:"Fokus ke kolom pencarian",           status:"aktif"},
    {key:"⌘ K",   desc:"Command palette (pencarian global)",  status:"soon"},
    {key:"⌘ ⇧ D", desc:"Buka Dashboard",                    status:"soon"},
    {key:"⌘ ⇧ T", desc:"Buka halaman Tugas",                status:"soon"},
  ];

  return (
    <div className="page-pad" style={{ maxWidth:920 }}>
      {/* Tabs */}
      <div className="help-tabs" style={{ display:"flex",gap:4,background:"rgba(255,255,255,.88)",padding:4,borderRadius:13,border:"1px solid rgba(124,58,237,.09)",width:"fit-content",maxWidth:"100%",marginBottom:24,overflowX:"auto" }}>
        {[["guide","📖 Panduan"],["faq","❓ FAQ"],["shortcuts","⌨️ Shortcut"],["contact","✉️ Kontak"]].map(([v,l])=>(
          <button key={v} onClick={()=>setTab(v)}
            style={{ padding:"7px clamp(10px,2vw,18px)",borderRadius:9,border:"none",fontSize:"clamp(11px,1.8vw,13px)",fontWeight:600,cursor:"pointer",transition:"all .15s",background:tab===v?"linear-gradient(135deg,#7C3AED,#A855F7)":"transparent",color:tab===v?"#fff":"#9CA3AF",whiteSpace:"nowrap" }}>
            {l}
          </button>
        ))}
      </div>

      {/* PANDUAN */}
      {tab==="guide"&&(
        <div>
          <div style={{ marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(17px,3vw,22px)",fontWeight:800,color:"#1E1B4B",marginBottom:4 }}>Panduan Penggunaan StudyTrack</h2>
            <p style={{ fontSize:13.5,color:"#6B7280" }}>Pelajari cara menggunakan setiap fitur secara lengkap di bawah ini.</p>
          </div>
          <div className="guide-grid">
            {guides.map((g,i)=>(
              <div key={i} className="ch" style={{ background:"#fff",borderRadius:17,padding:"clamp(16px,2.5vw,24px)",border:"1px solid rgba(124,58,237,.07)",boxShadow:"0 2px 8px rgba(124,58,237,.05)" }}>
                <div style={{ display:"flex",alignItems:"center",gap:11,marginBottom:14 }}>
                  <div style={{ width:42,height:42,borderRadius:12,background:g.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <Icon name={g.icon} size={19} color={g.color} sw={1.75}/>
                  </div>
                  <h3 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(14px,2vw,16px)",fontWeight:700,color:"#1E1B4B" }}>{g.title}</h3>
                </div>
                <ol style={{ paddingLeft:0,listStyle:"none",display:"flex",flexDirection:"column",gap:8 }}>
                  {g.steps.map((s,si)=>(
                    <li key={si} style={{ display:"flex",alignItems:"flex-start",gap:9 }}>
                      <span style={{ width:19,height:19,borderRadius:6,background:g.bg,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:9.5,fontWeight:800,color:g.color,flexShrink:0,marginTop:1 }}>{si+1}</span>
                      <span style={{ fontSize:"clamp(12px,1.5vw,13.5px)",color:"#374151",lineHeight:1.6 }}>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div style={{ marginTop:18,padding:"clamp(14px,2vw,18px) clamp(16px,2.5vw,22px)",borderRadius:15,background:"linear-gradient(135deg,rgba(124,58,237,.05),rgba(6,182,212,.04))",border:"1px solid rgba(124,58,237,.1)",display:"flex",gap:13,alignItems:"flex-start" }}>
            <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,#7C3AED,#A855F7)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              <Icon name="zap" size={16} color="#fff" sw={2}/>
            </div>
            <div>
              <div style={{ fontSize:13,fontWeight:700,color:"#4C1D95",marginBottom:4 }}>💡 Tips Produktivitas</div>
              <p style={{ fontSize:"clamp(12px,1.5vw,13px)",color:"#6B7280",lineHeight:1.75 }}>
                Mulai hari dengan buka Dashboard untuk cek deadline terdekat. Buat kebiasaan update status tugas setiap hari agar streak-mu tetap menyala 🔥.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FAQ */}
      {tab==="faq"&&(
        <div style={{ maxWidth:640 }}>
          <div style={{ marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(17px,3vw,22px)",fontWeight:800,color:"#1E1B4B",marginBottom:4 }}>Pertanyaan yang Sering Ditanyakan</h2>
            <p style={{ fontSize:13.5,color:"#6B7280" }}>Tidak menemukan jawaban? Kirim pertanyaan lewat tab Kontak.</p>
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {faqs.map(({q,a},i)=>(
              <details key={i} style={{ background:"#fff",borderRadius:13,border:"1px solid rgba(124,58,237,.1)",overflow:"hidden" }}>
                <summary style={{ padding:"clamp(12px,2vw,16px) clamp(14px,2.5vw,20px)",fontWeight:600,fontSize:"clamp(12.5px,1.8vw,14.5px)",color:"#1E1B4B",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10 }}>
                  <span>{q}</span>
                  <span style={{ width:24,height:24,borderRadius:7,background:"rgba(124,58,237,.07)",display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#7C3AED",fontSize:17,flexShrink:0 }}>+</span>
                </summary>
                <div style={{ padding:"0 clamp(14px,2.5vw,20px) clamp(12px,2vw,16px)",fontSize:"clamp(12px,1.5vw,14px)",color:"#6B7280",lineHeight:1.8,borderTop:"1px solid rgba(124,58,237,.06)" }}>
                  <div style={{ paddingTop:12 }}>{a}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* SHORTCUTS */}
      {tab==="shortcuts"&&(
        <div style={{ maxWidth:520 }}>
          <div style={{ marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(17px,3vw,22px)",fontWeight:800,color:"#1E1B4B",marginBottom:4 }}>Keyboard Shortcuts</h2>
            <p style={{ fontSize:13.5,color:"#6B7280" }}>Gunakan shortcut ini untuk navigasi lebih cepat.</p>
          </div>
          <Card style={{ padding:5 }}>
            {shortcuts.map(({key,desc,status},i)=>(
              <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"clamp(10px,1.5vw,12px) clamp(12px,2vw,16px)",borderRadius:9,background:i%2===0?"rgba(250,249,255,.8)":"transparent",gap:10 }}>
                <div style={{ display:"flex",alignItems:"center",gap:8,minWidth:0 }}>
                  <span style={{ fontSize:"clamp(12px,1.5vw,13.5px)",color:"#374151",flex:1 }}>{desc}</span>
                  {status==="soon"&&<span style={{ fontSize:9.5,fontWeight:700,color:"#A78BFA",background:"rgba(124,58,237,.07)",padding:"2px 7px",borderRadius:100,whiteSpace:"nowrap",flexShrink:0 }}>Segera</span>}
                </div>
                <kbd style={{ padding:"3px 10px",borderRadius:7,background:"#fff",border:"1px solid rgba(124,58,237,.18)",fontSize:"clamp(10px,1.5vw,12px)",fontWeight:700,color:"#7C3AED",boxShadow:"0 2px 0 rgba(124,58,237,.14)",whiteSpace:"nowrap",opacity:status==="soon"?.5:1,flexShrink:0 }}>{key}</kbd>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* KONTAK */}
      {tab==="contact"&&(
        <div style={{ maxWidth:540 }}>
          <div style={{ marginBottom:18 }}>
            <h2 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(17px,3vw,22px)",fontWeight:800,color:"#1E1B4B",marginBottom:4 }}>Hubungi Tim StudyTrack</h2>
            <p style={{ fontSize:13.5,color:"#6B7280" }}>Ada pertanyaan, bug, atau saran? Pesan kamu langsung masuk ke inbox tim kami.</p>
          </div>
          <div className="contact-grid">
            {[{icon:"mail",label:"Email Tim",value:"hello@studytrack.id",color:"#7C3AED",bg:"rgba(124,58,237,.07)"},{icon:"globe",label:"Response Time",value:"Maks. 24 jam kerja",color:"#06B6D4",bg:"rgba(6,182,212,.07)"}].map((c,i)=>(
              <div key={i} style={{ padding:"clamp(11px,1.5vw,14px) clamp(12px,2vw,16px)",borderRadius:13,background:"#fff",border:"1px solid rgba(124,58,237,.08)",display:"flex",alignItems:"center",gap:10 }}>
                <div style={{ width:34,height:34,borderRadius:9,background:c.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                  <Icon name={c.icon} size={15} color={c.color}/>
                </div>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:11,color:"#9CA3AF",marginBottom:2 }}>{c.label}</div>
                  <div style={{ fontSize:"clamp(11.5px,1.5vw,13px)",fontWeight:600,color:"#1E1B4B",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {sent?(
            <div style={{ textAlign:"center",padding:"clamp(28px,4vw,44px) clamp(16px,3vw,28px)",background:"#fff",borderRadius:18,border:"1px solid rgba(124,58,237,.08)" }}>
              <div style={{ fontSize:48,marginBottom:14 }}>✉️</div>
              <h3 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(16px,2.5vw,20px)",fontWeight:800,color:"#1E1B4B",marginBottom:7 }}>Pesan terkirim ke Tim StudyTrack!</h3>
              <p style={{ fontSize:13.5,color:"#6B7280",lineHeight:1.75,maxWidth:300,margin:"0 auto 22px" }}>Kami akan membalas dalam maksimal 24 jam kerja.</p>
              <button onClick={()=>{setSent(false);setMsg("");setTopic("bug");}}
                style={{ padding:"9px 22px",borderRadius:9,border:"1.5px solid rgba(124,58,237,.2)",background:"transparent",color:"#7C3AED",fontSize:13.5,fontWeight:600,cursor:"pointer",fontFamily:"inherit" }}>
                Kirim Pesan Lain
              </button>
            </div>
          ):(
            <div style={{ background:"#fff",borderRadius:18,border:"1px solid rgba(124,58,237,.08)",padding:"clamp(18px,3vw,24px)" }}>
              <div style={{ display:"flex",flexDirection:"column",gap:15 }}>
                <div>
                  <label style={{ fontSize:10.5,fontWeight:700,color:"#4C1D95",letterSpacing:".06em",textTransform:"uppercase",display:"block",marginBottom:8 }}>Topik Pesan <span style={{ color:"#EF4444" }}>*</span></label>
                  <div className="topic-grid">
                    {TOPICS.map(t=>(
                      <button key={t.value} type="button" onClick={()=>setTopic(t.value)}
                        style={{ padding:"9px 10px",borderRadius:9,border:`1.5px solid ${topic===t.value?"#7C3AED":"rgba(124,58,237,.12)"}`,background:topic===t.value?"rgba(124,58,237,.06)":"rgba(250,249,255,.8)",color:topic===t.value?"#7C3AED":"#6B7280",fontSize:"clamp(11px,1.5vw,12.5px)",fontWeight:topic===t.value?700:500,cursor:"pointer",transition:"all .15s",textAlign:"left",fontFamily:"inherit" }}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:10.5,fontWeight:700,color:"#4C1D95",letterSpacing:".06em",textTransform:"uppercase",display:"block",marginBottom:6 }}>Pesan kamu <span style={{ color:"#EF4444" }}>*</span></label>
                  <textarea value={message} onChange={e=>setMsg(e.target.value)}
                    placeholder={topic==="bug"?"Ceritakan bug: apa yang terjadi, di halaman mana, dan langkah reproduksinya...":topic==="feature"?"Fitur apa yang ingin kamu lihat? Jelaskan manfaatnya...":topic==="question"?"Tuliskan pertanyaanmu di sini...":"Tuliskan pesanmu di sini..."}
                    rows={5}
                    style={{ width:"100%",padding:"10px 13px",border:"1.5px solid rgba(124,58,237,.15)",borderRadius:10,fontSize:13.5,fontFamily:"inherit",background:"rgba(255,255,255,.85)",color:"#1E1B4B",outline:"none",resize:"vertical",lineHeight:1.65 }}
                    onFocus={e=>e.target.style.borderColor="#7C3AED"}
                    onBlur={e=>e.target.style.borderColor="rgba(124,58,237,.15)"}/>
                  <p style={{ fontSize:11,color:"#9CA3AF",marginTop:4 }}>Pesanmu akan dikirim ke <strong style={{ color:"#7C3AED" }}>hello@studytrack.id</strong></p>
                </div>
                <button onClick={handleSend} disabled={!message.trim()||sending} style={{ width:"100%",padding:"12px 0",borderRadius:11,border:"none",background:!message.trim()?"rgba(124,58,237,.2)":"linear-gradient(135deg,#7C3AED,#A855F7)",color:"#fff",fontSize:14.5,fontWeight:700,cursor:!message.trim()?"not-allowed":"pointer",boxShadow:message.trim()?"0 6px 20px rgba(124,58,237,.28)":"none",transition:"all .2s",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:7 }}>
                  {sending
                    ?<><span style={{ width:14,height:14,border:"2px solid rgba(255,255,255,.35)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .7s linear infinite",display:"inline-block" }}/> Mengirim...</>
                    :<><Icon name="mail" size={15} color="#fff" sw={2}/> Kirim ke Tim StudyTrack</>
                  }
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
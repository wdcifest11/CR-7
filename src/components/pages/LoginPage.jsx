import { useState } from "react";
import { Icon } from "../Icon";
import { Btn, Field, Sel } from "../ui/index";

const JURUSAN_LIST=[
  {value:"",label:"-- Pilih Jurusan --"},
  {value:"Teknik Informatika",label:"Teknik Informatika"},{value:"Sistem Informasi",label:"Sistem Informasi"},
  {value:"Teknik Elektro",label:"Teknik Elektro"},{value:"Teknik Sipil",label:"Teknik Sipil"},
  {value:"Teknik Mesin",label:"Teknik Mesin"},{value:"Teknik Kimia",label:"Teknik Kimia"},
  {value:"Kedokteran",label:"Kedokteran"},{value:"Farmasi",label:"Farmasi"},
  {value:"Psikologi",label:"Psikologi"},{value:"Hukum",label:"Hukum"},
  {value:"Manajemen",label:"Manajemen"},{value:"Akuntansi",label:"Akuntansi"},
  {value:"Ekonomi",label:"Ekonomi"},{value:"Ilmu Komunikasi",label:"Ilmu Komunikasi"},
  {value:"Desain Komunikasi Visual",label:"Desain Komunikasi Visual"},{value:"Arsitektur",label:"Arsitektur"},
  {value:"Biologi",label:"Biologi"},{value:"Kimia",label:"Kimia"},
  {value:"Matematika",label:"Matematika"},{value:"Fisika",label:"Fisika"},
  {value:"Pendidikan",label:"Pendidikan"},{value:"Sastra Indonesia",label:"Sastra Indonesia"},
  {value:"Sastra Inggris",label:"Sastra Inggris"},{value:"Hubungan Internasional",label:"Hubungan Internasional"},
  {value:"Lainnya",label:"Lainnya"},
];
const SMT_LIST=[
  {value:"Smt 1",label:"Semester 1"},{value:"Smt 2",label:"Semester 2"},
  {value:"Smt 3",label:"Semester 3"},{value:"Smt 4",label:"Semester 4"},
  {value:"Smt 5",label:"Semester 5"},{value:"Smt 6",label:"Semester 6"},
  {value:"Smt 7",label:"Semester 7"},{value:"Smt 8",label:"Semester 8"},
];

export const LoginPage = ({ onLogin, onBack }) => {
  const [tab, setTab]         = useState("login");
  const [ld, setLd]           = useState({email:"demo@student.ac.id",password:"demo123"});
  const [sd, setSd]           = useState({name:"",email:"",password:"",jurusan:"",smt:"Smt 1"});
  const [showP, setShowP]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});

  const validate=()=>{
    const e={};
    if(!sd.name.trim())                       e.name="Nama wajib diisi";
    if(!sd.email.trim())                      e.email="Email wajib diisi";
    if(!sd.password||sd.password.length<6)   e.password="Password minimal 6 karakter";
    if(!sd.jurusan)                           e.jurusan="Pilih jurusanmu dulu";
    setErrors(e); return Object.keys(e).length===0;
  };

  const doLogin=async(e)=>{
    e.preventDefault();
    if(!ld.email||!ld.password) return;
    setLoading(true);
    await new Promise(r=>setTimeout(r,800));
    onLogin({name:ld.email==="demo@student.ac.id"?"Ahmad Mahasiswa":ld.email.split("@")[0],email:ld.email,jurusan:ld.email==="demo@student.ac.id"?"Teknik Informatika — Smt 5":"Mahasiswa"});
  };
  const doSignup=async(e)=>{
    e.preventDefault();
    if(!validate()) return;
    setLoading(true);
    await new Promise(r=>setTimeout(r,900));
    onLogin({name:sd.name,email:sd.email,jurusan:`${sd.jurusan} — ${sd.smt}`});
  };

  const Spinner=()=>(
    <span style={{ display:"flex",alignItems:"center",gap:8 }}>
      <span style={{ width:14,height:14,border:"2px solid rgba(255,255,255,.35)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .7s linear infinite",display:"inline-block" }}/>
      Memproses...
    </span>
  );

  return (
    <div style={{ minHeight:"100vh",background:"linear-gradient(135deg,#FAF9FF 0%,#EDE9FE 40%,#F0F9FF 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"clamp(60px,8vw,80px) clamp(12px,3vw,24px) clamp(16px,3vw,24px)",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(124,58,237,.055) 1px,transparent 1px)",backgroundSize:"26px 26px",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",top:"-10%",left:"-5%",width:"clamp(280px,45vw,580px)",height:"clamp(280px,45vw,580px)",borderRadius:"50%",background:"radial-gradient(circle,rgba(124,58,237,.1) 0%,transparent 65%)",filter:"blur(60px)",animation:"drift 15s ease-in-out infinite",pointerEvents:"none" }}/>

      <button onClick={onBack} style={{ position:"fixed",top:16,left:16,display:"flex",alignItems:"center",gap:6,padding:"7px 13px",background:"rgba(255,255,255,.88)",border:"1px solid rgba(124,58,237,.15)",borderRadius:10,fontSize:13,fontWeight:600,color:"#7C3AED",cursor:"pointer",backdropFilter:"blur(12px)",zIndex:10 }}>
        <Icon name="chevL" size={14} color="#7C3AED"/> Kembali
      </button>

      <div className="login-card asi" style={{ width:"100%",maxWidth:900,background:"rgba(255,255,255,.75)",borderRadius:24,border:"1px solid rgba(124,58,237,.1)",boxShadow:"0 28px 70px rgba(124,58,237,.13)",backdropFilter:"blur(30px)",overflow:"hidden",position:"relative",zIndex:1 }}>

        {/* LEFT decorative panel */}
        <div className="login-left" style={{ padding:"clamp(32px,4vw,50px) clamp(28px,3vw,42px)",background:"linear-gradient(145deg,#7C3AED,#8B5CF6 40%,#A855F7 75%,#7C3AED)",backgroundSize:"300% 300%",animation:"gradMove 8s ease infinite",flexDirection:"column",justifyContent:"space-between",position:"relative",overflow:"hidden",display:"flex" }}>
          <div style={{ position:"absolute",top:-80,right:-80,width:260,height:260,borderRadius:"50%",background:"rgba(255,255,255,.06)",filter:"blur(30px)",pointerEvents:"none" }}/>
          <div style={{ position:"relative",zIndex:1 }}>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:"clamp(28px,4vw,44px)" }}>
              <div style={{ width:38,height:38,borderRadius:11,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center" }}>
                <Icon name="book" size={18} color="#fff" sw={2}/>
              </div>
              <span style={{ fontFamily:"'Sora',sans-serif",fontWeight:800,fontSize:19,color:"#fff" }}>StudyTrack</span>
            </div>
            <h2 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(20px,3vw,32px)",fontWeight:800,color:"#fff",lineHeight:1.25,marginBottom:12 }}>Lanjutkan perjalanan akademismu 🚀</h2>
            <p style={{ fontSize:"clamp(13px,1.5vw,14.5px)",color:"rgba(255,255,255,.72)",lineHeight:1.8,marginBottom:"clamp(24px,3vw,38px)" }}>Kelola semua tugas, deadline, dan progres belajarmu dengan satu platform yang powerful.</p>
            <div style={{ display:"flex",flexDirection:"column",gap:11 }}>
              {[{icon:"clock",t:"Manajemen tugas & deadline otomatis"},{icon:"zap",t:"Streak & gamifikasi untuk motivasi"},{icon:"trend",t:"Analytics real-time"},{icon:"notes",t:"Smart notes dengan pencarian cepat"}].map((f,i)=>(
                <div key={i} style={{ display:"flex",alignItems:"center",gap:11 }}>
                  <div style={{ width:30,height:30,borderRadius:8,background:"rgba(255,255,255,.14)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <Icon name={f.icon} size={14} color="#fff" sw={1.75}/>
                  </div>
                  <span style={{ fontSize:"clamp(12px,1.5vw,14px)",color:"rgba(255,255,255,.86)",fontWeight:500 }}>{f.t}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex",borderTop:"1px solid rgba(255,255,255,.15)",paddingTop:22,position:"relative",zIndex:1,marginTop:28 }}>
            {[["600+","Pengguna"],["98%","Kepuasan"],["4.9★","Rating"]].map(([n,l],i)=>(
              <div key={l} style={{ flex:1,textAlign:"center",borderRight:i<2?"1px solid rgba(255,255,255,.15)":"none" }}>
                <div style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(17px,2.5vw,21px)",fontWeight:800,color:"#fff" }}>{n}</div>
                <div style={{ fontSize:10,color:"rgba(255,255,255,.5)",marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT form */}
        <div className="login-right" style={{ background:"rgba(255,255,255,.97)",display:"flex",flexDirection:"column",justifyContent:"center",overflowY:"auto" }}>
          <div style={{ marginBottom:20 }}>
            <h3 style={{ fontFamily:"'Sora',sans-serif",fontSize:"clamp(18px,3vw,24px)",fontWeight:800,color:"#1E1B4B",marginBottom:4 }}>
              {tab==="login"?"Selamat datang kembali 👋":"Buat akun baru ✨"}
            </h3>
            <p style={{ fontSize:13,color:"#9CA3AF" }}>{tab==="login"?"Masuk untuk melanjutkan belajar":"Mulai gratis, tanpa kartu kredit"}</p>
          </div>

          {/* Tabs */}
          <div style={{ display:"flex",background:"rgba(124,58,237,.06)",borderRadius:11,padding:3,marginBottom:20,border:"1px solid rgba(124,58,237,.1)" }}>
            {[["login","Masuk"],["signup","Daftar"]].map(([v,l])=>(
              <button key={v} onClick={()=>{setTab(v);setErrors({});}}
                style={{ flex:1,padding:"8px 0",borderRadius:8,border:"none",fontSize:13.5,fontWeight:600,background:tab===v?"#fff":"transparent",color:tab===v?"#7C3AED":"#9CA3AF",boxShadow:tab===v?"0 2px 8px rgba(124,58,237,.12)":"none",transition:"all .2s",cursor:"pointer" }}>
                {l}
              </button>
            ))}
          </div>

          {/* Demo hint */}
          {tab==="login"&&(
            <div style={{ padding:"10px 13px",background:"linear-gradient(135deg,rgba(124,58,237,.05),rgba(168,85,247,.05))",borderRadius:11,border:"1px solid rgba(124,58,237,.12)",marginBottom:18,display:"flex",gap:10,alignItems:"flex-start" }}>
              <span style={{ fontSize:15 }}>💌</span>
              <div>
                <div style={{ fontSize:11,fontWeight:700,color:"#7C3AED",marginBottom:3 }}>Demo Account</div>
                <div style={{ fontSize:11.5,color:"#6B7280",lineHeight:1.6 }}>
                  Email: <code style={{ background:"rgba(124,58,237,.08)",padding:"1px 5px",borderRadius:4,color:"#7C3AED",fontWeight:600 }}>demo@student.ac.id</code>{" "}
                  Pass: <code style={{ background:"rgba(124,58,237,.08)",padding:"1px 5px",borderRadius:4,color:"#7C3AED",fontWeight:600 }}>demo123</code>
                </div>
              </div>
            </div>
          )}

          {tab==="login"?(
            <form onSubmit={doLogin} style={{ display:"flex",flexDirection:"column",gap:13 }}>
              <Field label="Email" type="email" icon="mail" placeholder="nama@student.ac.id" value={ld.email} onChange={e=>setLd({...ld,email:e.target.value})} required/>
              <div>
                <Field label="Password" type={showP?"text":"password"} placeholder="Password" value={ld.password} onChange={e=>setLd({...ld,password:e.target.value})} required/>
                <button type="button" onClick={()=>setShowP(!showP)} style={{ fontSize:11.5,color:"#A78BFA",background:"none",border:"none",marginTop:4,cursor:"pointer",fontWeight:600 }}>
                  {showP?"🙈 Sembunyikan":"👁 Tampilkan"} password
                </button>
              </div>
              <Btn type="submit" full size="lg" disabled={loading} style={{ borderRadius:11,marginTop:2 }}>
                {loading?<Spinner/>:"Masuk ke Dashboard →"}
              </Btn>
            </form>
          ):(
            <form onSubmit={doSignup} style={{ display:"flex",flexDirection:"column",gap:12 }}>
              <div>
                <Field label="Nama Lengkap" icon="user" placeholder="Nama lengkapmu" value={sd.name} onChange={e=>{setSd({...sd,name:e.target.value});setErrors({...errors,name:""}); }} required/>
                {errors.name&&<p style={{ fontSize:11,color:"#EF4444",marginTop:3 }}>⚠ {errors.name}</p>}
              </div>
              <div>
                <Field label="Email" type="email" icon="mail" placeholder="nama@student.ac.id" value={sd.email} onChange={e=>{setSd({...sd,email:e.target.value});setErrors({...errors,email:""}); }} required/>
                {errors.email&&<p style={{ fontSize:11,color:"#EF4444",marginTop:3 }}>⚠ {errors.email}</p>}
              </div>
              <div>
                <Sel label="Jurusan" value={sd.jurusan} onChange={e=>{setSd({...sd,jurusan:e.target.value});setErrors({...errors,jurusan:""}); }} options={JURUSAN_LIST} required/>
                {errors.jurusan&&<p style={{ fontSize:11,color:"#EF4444",marginTop:3 }}>⚠ {errors.jurusan}</p>}
              </div>
              <Sel label="Semester" value={sd.smt} onChange={e=>setSd({...sd,smt:e.target.value})} options={SMT_LIST}/>
              <div>
                <Field label="Password" type={showP?"text":"password"} placeholder="Min. 6 karakter" value={sd.password} onChange={e=>{setSd({...sd,password:e.target.value});setErrors({...errors,password:""}); }} required/>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:4 }}>
                  {errors.password?<p style={{ fontSize:11,color:"#EF4444" }}>⚠ {errors.password}</p>:<span/>}
                  <button type="button" onClick={()=>setShowP(!showP)} style={{ fontSize:11.5,color:"#A78BFA",background:"none",border:"none",cursor:"pointer",fontWeight:600 }}>
                    {showP?"🙈 Sembunyikan":"👁 Tampilkan"}
                  </button>
                </div>
              </div>
              {sd.password&&(
                <div>
                  <div style={{ height:3,borderRadius:2,background:"#E5E7EB",overflow:"hidden" }}>
                    <div style={{ height:"100%",borderRadius:2,width:sd.password.length>=10?"100%":sd.password.length>=6?"60%":"28%",background:sd.password.length>=10?"#10B981":sd.password.length>=6?"#F59E0B":"#EF4444",transition:"all .3s" }}/>
                  </div>
                  <p style={{ fontSize:10.5,color:sd.password.length>=10?"#10B981":sd.password.length>=6?"#F59E0B":"#EF4444",marginTop:3 }}>
                    {sd.password.length>=10?"✓ Password kuat":sd.password.length>=6?"Password cukup":"Password terlalu pendek"}
                  </p>
                </div>
              )}
              <Btn type="submit" full size="lg" disabled={loading} style={{ borderRadius:11,marginTop:2 }}>
                {loading?<Spinner/>:"Buat Akun Sekarang →"}
              </Btn>
              <p style={{ fontSize:11.5,color:"#9CA3AF",textAlign:"center" }}>
                Dengan mendaftar, kamu menyetujui{" "}
                <span style={{ color:"#7C3AED",fontWeight:600,cursor:"pointer" }}>Syarat & Ketentuan</span> kami.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
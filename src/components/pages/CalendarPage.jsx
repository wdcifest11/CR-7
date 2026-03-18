import { useState } from "react";
import { Icon } from "../Icon";
import { Card, Badge } from "../ui/index";
import { getDaysLeft } from "../../utils/helpers";
import { priorityConfig } from "../../config/statusConfig";

export const CalendarPage = ({ tasks }) => {
  const [cur, setCur] = useState(new Date(2026,2));
  const [sel, setSel] = useState(null);
  const yr=cur.getFullYear(), mo=cur.getMonth();
  const dim=new Date(yr,mo+1,0).getDate(), fd=new Date(yr,mo,1).getDay();
  const today = new Date("2026-03-05");

  const getD = d => {
    if(!d) return [];
    const ds=`${yr}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    return tasks.filter(t=>t.deadline===ds);
  };
  const cells=[]; for(let i=0;i<fd;i++) cells.push(null); for(let d=1;d<=dim;d++) cells.push(d);
  const st = sel ? getD(sel) : [];
  const upcoming = [...tasks].sort((a,b)=>new Date(a.deadline)-new Date(b.deadline)).filter(t=>t.status!=="completed").slice(0,5);

  return (
    <div className="page-pad">
      <div className="cal-wrap">
        {/* Main calendar */}
        <Card style={{ padding:"clamp(16px,3vw,26px)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <button onClick={()=>setCur(new Date(yr,mo-1))} style={{ width:34,height:34,borderRadius:9,border:"1px solid rgba(124,58,237,.1)",background:"rgba(255,255,255,.85)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
              <Icon name="chevL" size={15} color="#7C3AED"/>
            </button>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(15px,3vw,19px)", fontWeight:800, color:"#1E1B4B" }}>
              {cur.toLocaleString("id-ID",{month:"long",year:"numeric"})}
            </h2>
            <button onClick={()=>setCur(new Date(yr,mo+1))} style={{ width:34,height:34,borderRadius:9,border:"1px solid rgba(124,58,237,.1)",background:"rgba(255,255,255,.85)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
              <Icon name="chevR" size={15} color="#7C3AED"/>
            </button>
          </div>

          {/* Day headers */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:3, marginBottom:6 }}>
            {["Min","Sen","Sel","Rab","Kam","Jum","Sab"].map(d=>(
              <div key={d} style={{ textAlign:"center", fontSize:"clamp(9px,1.5vw,11px)", fontWeight:700, color:"#A78BFA", padding:"3px 0" }}>{d}</div>
            ))}
          </div>

          {/* Calendar cells */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:3 }}>
            {cells.map((day,idx)=>{
              const dt=getD(day);
              const isT=day&&yr===today.getFullYear()&&mo===today.getMonth()&&day===today.getDate();
              const isSel=day===sel;
              return (
                <div key={idx} onClick={()=>day&&setSel(day===sel?null:day)}
                  style={{ minHeight:"clamp(44px,7vw,60px)", borderRadius:9, padding:"clamp(3px,1vw,5px)", background:isSel?"linear-gradient(135deg,#7C3AED,#A855F7)":isT?"rgba(124,58,237,.07)":day?"rgba(250,249,255,.7)":"transparent", border:isSel?"none":isT?"1.5px solid rgba(124,58,237,.22)":day?"1px solid rgba(124,58,237,.05)":"none", cursor:day?"pointer":"default", transition:"all .15s" }}
                  onMouseEnter={e=>{if(day&&!isSel)e.currentTarget.style.background="rgba(124,58,237,.06)";}}
                  onMouseLeave={e=>{if(day&&!isSel)e.currentTarget.style.background=isT?"rgba(124,58,237,.07)":"rgba(250,249,255,.7)";}}>
                  {day&&(<>
                    <div style={{ fontSize:"clamp(10px,2vw,12.5px)", fontWeight:isT?800:500, color:isSel?"#fff":isT?"#7C3AED":"#1E1B4B", marginBottom:3 }}>{day}</div>
                    {dt.slice(0,2).map(t=><div key={t.id} style={{ height:3,borderRadius:2,background:isSel?"rgba(255,255,255,.55)":priorityConfig[t.priority].color,width:"100%",marginBottom:2 }}/>)}
                    {dt.length>2&&<div style={{ fontSize:9,color:isSel?"rgba(255,255,255,.7)":"#A78BFA",fontWeight:600 }}>+{dt.length-2}</div>}
                  </>)}
                </div>
              );
            })}
          </div>

          {/* Mobile: inline task detail (shows on tablet/mobile when cal-sidebar hidden) */}
          <div className="cal-mob-detail">
            {sel && (
              <div style={{ marginTop:14, padding:"14px 16px", borderRadius:13, background:"rgba(124,58,237,.04)", border:"1px solid rgba(124,58,237,.1)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                  <h3 style={{ fontSize:13, fontWeight:700, color:"#1E1B4B" }}>{sel} {cur.toLocaleString("id-ID",{month:"long"})}</h3>
                  <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",cursor:"pointer",color:"#9CA3AF",display:"flex",alignItems:"center" }}><Icon name="x" size={14}/></button>
                </div>
                {st.length===0
                  ? <p style={{ fontSize:12,color:"#10B981" }}>Tidak ada tugas 🎉</p>
                  : st.map(t=>{const pc=priorityConfig[t.priority];return(<div key={t.id} style={{ padding:"8px 10px",borderRadius:9,background:"#fff",borderLeft:`3px solid ${pc.color}`,marginBottom:6 }}><div style={{ fontSize:12,fontWeight:600,color:"#1E1B4B",marginBottom:3 }}>{t.title}</div><Badge color={pc.color} bg={pc.bg} size="sm">{pc.label}</Badge></div>);})
                }
              </div>
            )}
            <Card style={{ padding:16, marginTop:14 }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"#1E1B4B", marginBottom:10 }}>Deadline Terdekat</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {upcoming.map(task=>{const dl=getDaysLeft(task.deadline),pc=priorityConfig[task.priority];return(<div key={task.id} style={{ display:"flex",alignItems:"center",gap:9 }}><div style={{ width:6,height:6,borderRadius:"50%",background:pc.color,flexShrink:0 }}/><div style={{ flex:1,minWidth:0 }}><div style={{ fontSize:12,fontWeight:600,color:"#1E1B4B",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{task.title}</div></div><div style={{ fontSize:11,fontWeight:700,color:dl<=3?"#EF4444":"#A78BFA",flexShrink:0 }}>{dl}h</div></div>);})}
              </div>
            </Card>
          </div>
        </Card>

        {/* Desktop sidebar */}
        <div className="cal-sidebar">
          <Card style={{ padding:18 }}>
            <h3 style={{ fontSize:13.5, fontWeight:700, color:"#1E1B4B", marginBottom:11 }}>
              {sel?`${sel} ${cur.toLocaleString("id-ID",{month:"long"})}`:"Pilih tanggal"}
            </h3>
            {!sel
              ?<p style={{ fontSize:12,color:"#A78BFA",textAlign:"center",padding:"22px 0" }}>Klik tanggal untuk lihat tugas</p>
              :st.length===0
              ?<p style={{ fontSize:12,color:"#10B981",textAlign:"center",padding:"22px 0" }}>Tidak ada tugas 🎉</p>
              :<div style={{ display:"flex",flexDirection:"column",gap:7 }}>{st.map(t=>{const pc=priorityConfig[t.priority];return(<div key={t.id} style={{ padding:"9px 11px",borderRadius:9,background:"rgba(250,249,255,.8)",borderLeft:`3px solid ${pc.color}` }}><div style={{ fontSize:12,fontWeight:600,color:"#1E1B4B",marginBottom:3 }}>{t.title}</div><Badge color={pc.color} bg={pc.bg} size="sm">{pc.label}</Badge></div>);})}</div>
            }
          </Card>
          <Card style={{ padding:18 }}>
            <h3 style={{ fontSize:13.5, fontWeight:700, color:"#1E1B4B", marginBottom:11 }}>Deadline Terdekat</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {upcoming.map(task=>{const dl=getDaysLeft(task.deadline),pc=priorityConfig[task.priority];return(<div key={task.id} style={{ display:"flex",alignItems:"center",gap:9 }}><div style={{ width:6,height:6,borderRadius:"50%",background:pc.color,flexShrink:0 }}/><div style={{ flex:1,minWidth:0 }}><div style={{ fontSize:12,fontWeight:600,color:"#1E1B4B",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{task.title}</div></div><div style={{ fontSize:11,fontWeight:700,color:dl<=3?"#EF4444":"#A78BFA",flexShrink:0 }}>{dl}h</div></div>);})}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
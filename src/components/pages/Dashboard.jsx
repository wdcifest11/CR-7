import { Card, Badge } from "../ui/index";
import { Sparkline, Donut, Bars } from "../charts/index";
import { Icon } from "../Icon";
import { getDaysLeft, formatDate } from "../../utils/helpers";
import { priorityConfig, statusConfig } from "../../config/statusConfig";

export const Dashboard = ({ user, tasks }) => {
  const done  = tasks.filter(t => t.status === "completed").length;
  const wip   = tasks.filter(t => t.status === "in-progress").length;
  const pend  = tasks.filter(t => t.status === "pending").length;
  const total = tasks.length;
  const rate  = total ? Math.round((done/total)*100) : 0;

  const wkData = [
    {name:"Sen",aktif:2,selesai:1},{name:"Sel",aktif:1,selesai:2},{name:"Rab",aktif:3,selesai:2},
    {name:"Kam",aktif:2,selesai:3},{name:"Jum",aktif:4,selesai:2},{name:"Sab",aktif:1,selesai:3},{name:"Min",aktif:2,selesai:1},
  ];
  const spark = [3,5,4,7,5,8,6,9,7,11,8,10];
  const donut = [
    {value:done, color:"#10B981", label:"Selesai"},
    {value:wip,  color:"#7C3AED", label:"Dikerjakan"},
    {value:pend, color:"#E5E7EB", label:"Pending"},
  ];
  const upcoming = [...tasks].sort((a,b) => new Date(a.deadline)-new Date(b.deadline)).slice(0,4);
  const stats = [
    {label:"Total Tugas",value:total,icon:"book", color:"#7C3AED",bg:"rgba(124,58,237,.08)",delta:"+2 minggu ini"},
    {label:"Selesai",    value:done, icon:"check",color:"#10B981",bg:"rgba(16,185,129,.08)",delta:`${rate}% selesai`},
    {label:"Dikerjakan", value:wip,  icon:"clock",color:"#F59E0B",bg:"rgba(245,158,11,.08)", delta:"Sedang aktif"},
    {label:"Terlambat",  value:0,    icon:"x",    color:"#EF4444",bg:"rgba(239,68,68,.08)",  delta:"Semua on-track ✓"},
  ];

  return (
    <div className="page-pad">
      {/* Welcome banner */}
      <div style={{ borderRadius:22, background:"linear-gradient(135deg,#4C1D95,#7C3AED 45%,#A855F7)", padding:"clamp(18px,3vw,26px) clamp(18px,3vw,28px)", marginBottom:20, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-60,right:-60,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,.07)",filter:"blur(40px)" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12, position:"relative" }}>
          <div>
            <p style={{ fontSize:13, color:"rgba(255,255,255,.6)", marginBottom:4, fontWeight:500 }}>Selamat datang kembali,</p>
            <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(18px,4vw,28px)", fontWeight:800, color:"#fff", marginBottom:8 }}>{user?.name} 👋</h2>
            <p style={{ fontSize:"clamp(12px,2vw,13.5px)", color:"rgba(255,255,255,.75)", marginBottom:14, maxWidth:380 }}>
              Kamu punya <strong>{wip+pend} tugas aktif</strong>. Progres <strong>{rate}%</strong>!
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ flex:1, maxWidth:180, height:6, borderRadius:3, background:"rgba(255,255,255,.2)", overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${rate}%`, borderRadius:3, background:"rgba(255,255,255,.85)" }}/>
              </div>
              <span style={{ fontSize:13, color:"#fff", fontWeight:700 }}>{rate}%</span>
            </div>
          </div>
          <div style={{ textAlign:"center", flexShrink:0 }}>
            <div style={{ fontSize:40, lineHeight:1, marginBottom:3 }}>🔥</div>
            <div style={{ fontSize:"clamp(16px,3vw,18px)", fontWeight:800, color:"#fff", fontFamily:"'Sora',sans-serif" }}>7</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,.6)" }}>Day Streak</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="dash-stats stagger">
        {stats.map((s,i) => (
          <div key={i} className="au ch" style={{ background:"#fff", borderRadius:16, padding:"clamp(14px,2vw,18px) clamp(14px,2vw,20px)", border:"1px solid rgba(124,58,237,.06)", boxShadow:"0 1px 4px rgba(124,58,237,.06)", animationDelay:`${i*60}ms` }}>
            <div style={{ width:38,height:38,borderRadius:10,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10 }}>
              <Icon name={s.icon} size={17} color={s.color} sw={1.75}/>
            </div>
            <div style={{ fontSize:"clamp(22px,5vw,30px)", fontWeight:800, color:"#1E1B4B", fontFamily:"'Sora',sans-serif", lineHeight:1, marginBottom:2 }}>{s.value}</div>
            <div style={{ fontSize:"clamp(11px,1.5vw,13px)", fontWeight:600, color:"#374151", marginBottom:2 }}>{s.label}</div>
            <div style={{ fontSize:11, color:"#9CA3AF" }}>{s.delta}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="dash-row1">
        <Card style={{ padding:"clamp(16px,2.5vw,22px)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, flexWrap:"wrap", gap:8 }}>
            <div>
              <h3 style={{ fontSize:"clamp(13px,2vw,15px)", fontWeight:700, color:"#1E1B4B", marginBottom:2 }}>Aktivitas Mingguan</h3>
              <p style={{ fontSize:12, color:"#9CA3AF" }}>Aktif vs selesai</p>
            </div>
            <div style={{ display:"flex", gap:10, fontSize:11, color:"#9CA3AF" }}>
              <span style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ width:8,height:8,borderRadius:2,background:"#7C3AED",display:"inline-block" }}/>Aktif</span>
              <span style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ width:8,height:8,borderRadius:2,background:"#10B981",display:"inline-block" }}/>Selesai</span>
            </div>
          </div>
          <Bars data={wkData} height={130} />
        </Card>
        <Card style={{ padding:"clamp(16px,2.5vw,22px)" }}>
          <h3 style={{ fontSize:"clamp(13px,2vw,15px)", fontWeight:700, color:"#1E1B4B", marginBottom:2 }}>Status Tugas</h3>
          <p style={{ fontSize:12, color:"#9CA3AF", marginBottom:14 }}>Distribusi</p>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:14 }}><Donut data={donut} size={110}/></div>
          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            {donut.map((d,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8,height:8,borderRadius:"50%",background:d.color }}/>
                  <span style={{ fontSize:12, color:"#6B7280" }}>{d.label}</span>
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:"#1E1B4B" }}>{d.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="dash-row2">
        <Card style={{ padding:"clamp(16px,2.5vw,22px)" }}>
          <h3 style={{ fontSize:"clamp(13px,2vw,15px)", fontWeight:700, color:"#1E1B4B", marginBottom:2 }}>Tren Produktivitas</h3>
          <p style={{ fontSize:12, color:"#9CA3AF", marginBottom:6 }}>30 hari terakhir</p>
          <div style={{ display:"flex", alignItems:"baseline", gap:6, marginBottom:12 }}>
            <span style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(22px,4vw,32px)", fontWeight:800, color:"#1E1B4B" }}>+24%</span>
            <span style={{ fontSize:12, color:"#10B981", fontWeight:600 }}>↑ vs bulan lalu</span>
          </div>
          <Sparkline data={spark} color="#7C3AED" height={80}/>
        </Card>
        <Card style={{ padding:"clamp(16px,2.5vw,22px)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div>
              <h3 style={{ fontSize:"clamp(13px,2vw,15px)", fontWeight:700, color:"#1E1B4B", marginBottom:2 }}>Tugas Mendatang</h3>
              <p style={{ fontSize:12, color:"#9CA3AF" }}>Deadline terdekat</p>
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {upcoming.map(task => {
              const dl = getDaysLeft(task.deadline);
              const pc = priorityConfig[task.priority];
              const sc = statusConfig[task.status];
              return (
                <div key={task.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 12px", borderRadius:10, background:"rgba(250,249,255,.8)", border:"1px solid rgba(124,58,237,.05)", gap:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, flex:1, minWidth:0 }}>
                    <div style={{ width:7,height:7,borderRadius:"50%",background:pc.color,flexShrink:0 }}/>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontSize:"clamp(11px,1.5vw,12.5px)", fontWeight:600, color:"#1E1B4B", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{task.title}</div>
                      <div style={{ fontSize:11, color:"#9CA3AF" }}>{task.subject}</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                    <Badge color={sc.color} bg={sc.bg}>{sc.label}</Badge>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:12, fontWeight:700, color:dl<=3?"#EF4444":dl<=7?"#F59E0B":"#1E1B4B" }}>{dl}h</div>
                      <div style={{ fontSize:10, color:"#9CA3AF" }}>{formatDate(task.deadline)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};
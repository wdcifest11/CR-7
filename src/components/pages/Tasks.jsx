import { useState } from "react";
import { Icon } from "../Icon";
import { Badge, Btn, Card, Modal, Toast, Empty, Field, Sel } from "../ui/index";
import { getDaysLeft, formatDate } from "../../utils/helpers";
import { priorityConfig, statusConfig } from "../../config/statusConfig";

export const Tasks = ({ tasks, setTasks }) => {
  const [open, setOpen]=useState(false), [ed, setEd]=useState(null), [filter, setFilter]=useState("all");
  const [search, setSearch]=useState(""), [toast, setToast]=useState(null), [del, setDel]=useState(null);
  const ef={title:"",subject:"",description:"",priority:"medium",deadline:"",status:"pending"};
  const [form, setForm]=useState(ef);

  const filtered=tasks.filter(t=>
    (filter==="all"||t.status===filter)&&
    (!search||t.title.toLowerCase().includes(search.toLowerCase())||t.subject.toLowerCase().includes(search.toLowerCase()))
  );

  const save=()=>{
    if(!form.title.trim()||!form.subject.trim()||!form.deadline){setToast({message:"Lengkapi semua field!",type:"error"});return;}
    if(ed){setTasks(tasks.map(t=>t.id===ed.id?{...form,id:ed.id}:t));setToast({message:"Tugas diperbarui ✓",type:"success"});}
    else{setTasks([...tasks,{...form,id:Date.now(),createdAt:new Date().toISOString().split("T")[0]}]);setToast({message:"Tugas dibuat ✓",type:"success"});}
    setOpen(false);
  };

  const tabs=[
    {v:"all",        l:"Semua",    c:tasks.length},
    {v:"pending",    l:"Pending",  c:tasks.filter(t=>t.status==="pending").length},
    {v:"in-progress",l:"Dikerjakan",c:tasks.filter(t=>t.status==="in-progress").length},
    {v:"completed",  l:"Selesai",  c:tasks.filter(t=>t.status==="completed").length},
  ];

  return (
    <div className="page-pad">
      {toast&&<Toast message={toast.message} type={toast.type} onClose={()=>setToast(null)}/>}

      {/* Search + Add */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16, flexWrap:"wrap" }}>
        <div style={{ position:"relative", flex:1, minWidth:160 }}>
          <span style={{ position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",color:"#A78BFA",pointerEvents:"none" }}><Icon name="search" size={15}/></span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari tugas..."
            style={{ width:"100%",padding:"9px 12px 9px 36px",border:"1.5px solid rgba(124,58,237,.12)",borderRadius:10,fontSize:13.5,fontFamily:"inherit",background:"rgba(255,255,255,.85)",outline:"none",color:"#1E1B4B" }}/>
        </div>
        <Btn icon="plus" onClick={()=>{setEd(null);setForm(ef);setOpen(true);}} size="md">Tambah Tugas</Btn>
      </div>

      {/* Filter tabs — scrollable */}
      <div style={{ overflowX:"auto", marginBottom:16, paddingBottom:2 }}>
        <div style={{ display:"flex", gap:4, background:"rgba(255,255,255,.85)", padding:"5px", borderRadius:12, border:"1px solid rgba(124,58,237,.08)", width:"fit-content", minWidth:"100%" }}>
          {tabs.map(t=>(
            <button key={t.v} onClick={()=>setFilter(t.v)}
              style={{ padding:"7px clamp(8px,2vw,14px)", borderRadius:8, border:"none", fontSize:"clamp(11px,1.5vw,12.5px)", fontWeight:600, cursor:"pointer", transition:"all .15s", background:filter===t.v?"linear-gradient(135deg,#7C3AED,#A855F7)":"transparent", color:filter===t.v?"#fff":"#9CA3AF", whiteSpace:"nowrap", flex:1 }}>
              {t.l} <span style={{ opacity:.8, marginLeft:2, fontSize:11 }}>{t.c}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Task list */}
      {filtered.length===0
        ?<Card><Empty icon="tasks" title={search?"Tidak ditemukan":"Belum ada tugas"} desc={search?"Coba kata kunci lain":"Buat tugas pertamamu."} action={!search&&<Btn icon="plus" onClick={()=>{setEd(null);setForm(ef);setOpen(true);}}>Buat Tugas Pertama</Btn>}/></Card>
        :(
          <div className="stagger" style={{ display:"flex",flexDirection:"column",gap:10 }}>
            {filtered.map((task,i)=>{
              const dl=getDaysLeft(task.deadline), pc=priorityConfig[task.priority], sc=statusConfig[task.status];
              const urg=dl<=3&&task.status!=="completed";
              return(
                <div key={task.id} className="au ch" style={{ background:"#fff",borderRadius:14,padding:"clamp(12px,2vw,15px) clamp(14px,2vw,18px)",border:`1px solid ${urg?"rgba(239,68,68,.15)":"rgba(124,58,237,.06)"}`,boxShadow:"0 1px 4px rgba(124,58,237,.05)",animationDelay:`${i*40}ms` }}>
                  <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8 }}>
                    <div style={{ display:"flex",alignItems:"flex-start",gap:9,flex:1,minWidth:0 }}>
                      <div onClick={()=>{const o=["pending","in-progress","completed"];const n=o[(o.indexOf(task.status)+1)%o.length];setTasks(tasks.map(t=>t.id===task.id?{...t,status:n}:t));}}
                        style={{ width:20,height:20,borderRadius:6,border:`2px solid ${task.status==="completed"?"#10B981":"rgba(124,58,237,.2)"}`,background:task.status==="completed"?"#10B981":"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,marginTop:2,transition:"all .15s" }}>
                        {task.status==="completed"&&<Icon name="check" size={11} color="#fff" sw={3}/>}
                      </div>
                      <div style={{ flex:1,minWidth:0 }}>
                        <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:4,flexWrap:"wrap" }}>
                          <span style={{ fontSize:"clamp(12px,1.5vw,14px)",fontWeight:600,color:task.status==="completed"?"#9CA3AF":"#1E1B4B",textDecoration:task.status==="completed"?"line-through":"none" }}>{task.title}</span>
                          <Badge color={pc.color} bg={pc.bg}>{pc.label}</Badge>
                          <Badge color={sc.color} bg={sc.bg}>{sc.label}</Badge>
                        </div>
                        <div style={{ fontSize:12,color:"#9CA3AF" }}>{task.subject}</div>
                        {task.description&&<p style={{ fontSize:13,color:"#6B7280",lineHeight:1.5,marginTop:4 }}>{task.description}</p>}
                      </div>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",gap:6,flexShrink:0 }}>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontSize:12,fontWeight:700,color:urg?"#EF4444":"#1E1B4B",whiteSpace:"nowrap" }}>{dl<0?`${Math.abs(dl)}h terlambat`:dl===0?"Hari ini":`${dl}h`}</div>
                        <div style={{ fontSize:10,color:"#9CA3AF",whiteSpace:"nowrap" }}>{formatDate(task.deadline)}</div>
                      </div>
                      <div style={{ display:"flex",gap:4 }}>
                        <button onClick={()=>{setEd(task);setForm(task);setOpen(true);}} style={{ width:30,height:30,borderRadius:8,border:"1px solid rgba(124,58,237,.1)",background:"rgba(255,255,255,.85)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}><Icon name="edit" size={13} color="#7C3AED"/></button>
                        <button onClick={()=>setDel(task)} style={{ width:30,height:30,borderRadius:8,border:"1px solid rgba(239,68,68,.12)",background:"rgba(255,255,255,.85)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}><Icon name="trash" size={13} color="#EF4444"/></button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      }

      <Modal isOpen={open} onClose={()=>setOpen(false)} title={ed?"Edit Tugas":"Buat Tugas Baru"} size="md">
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          <Field label="Judul Tugas" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Contoh: Laporan Praktikum" required/>
          <Field label="Mata Kuliah" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Contoh: Kimia Dasar" required/>
          <Field label="Deskripsi" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Detail tugas..." multiline rows={3}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="Deadline" type="date" value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})} required/>
            <Sel label="Prioritas" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})} options={[{value:"low",label:"🟢 Low"},{value:"medium",label:"🟡 Medium"},{value:"high",label:"🔴 High"}]}/>
          </div>
          <Sel label="Status" value={form.status} onChange={e=>setForm({...form,status:e.target.value})} options={[{value:"pending",label:"⏳ Pending"},{value:"in-progress",label:"⏱️ Dikerjakan"},{value:"completed",label:"✓ Selesai"}]}/>
          <div style={{ display:"flex",gap:10,paddingTop:8,borderTop:"1px solid rgba(124,58,237,.06)" }}>
            <Btn variant="secondary" full onClick={()=>setOpen(false)}>Batal</Btn>
            <Btn full onClick={save}>{ed?"Simpan Perubahan":"Buat Tugas"}</Btn>
          </div>
        </div>
      </Modal>
      <Modal isOpen={!!del} onClose={()=>setDel(null)} title="Hapus Tugas?" size="sm">
        <p style={{ fontSize:14,color:"#6B7280",marginBottom:20 }}>Yakin hapus "<strong>{del?.title}</strong>"? Tidak bisa dibatalkan.</p>
        <div style={{ display:"flex",gap:10 }}>
          <Btn variant="secondary" full onClick={()=>setDel(null)}>Batal</Btn>
          <Btn variant="danger" full onClick={()=>{setTasks(tasks.filter(t=>t.id!==del.id));setToast({message:"Tugas dihapus",type:"success"});setDel(null);}}>Hapus</Btn>
        </div>
      </Modal>
    </div>
  );
};
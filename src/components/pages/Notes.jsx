import { useState } from "react";
import { Icon } from "../Icon";
import { Btn } from "../ui/Btn";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Modal } from "../ui/Modal";
import { Toast } from "../ui/Toast";
import { Empty } from "../ui/Empty";
import { Field } from "../ui/Field";
import { formatDate } from "../../utils/helpers";

export const Notes = ({ notes, setNotes }) => {
  const [sel, setSel]       = useState(notes[0] || null);
  const [open, setOpen]     = useState(false);
  const [ed, setEd]         = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast]   = useState(null);
  const [mobView, setMobView] = useState("list"); // "list" | "detail"

  const ef = { title: "", category: "General", content: "", isPinned: false };
  const [form, setForm] = useState(ef);

  const filt   = notes.filter((n) => !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()));
  const pinned = filt.filter((n) => n.isPinned);
  const unpin  = filt.filter((n) => !n.isPinned);

  const oCreate = () => { setEd(null); setForm(ef); setOpen(true); };
  const oEdit   = (n) => { setEd(n); setForm(n); setOpen(true); };

  const save = () => {
    if (!form.title.trim() || !form.content.trim()) {
      setToast({ message: "Lengkapi judul & isi!", type: "error" });
      return;
    }
    if (ed) {
      const u = notes.map((n) => (n.id === ed.id ? { ...form, id: ed.id } : n));
      setNotes(u);
      setSel(u.find((n) => n.id === ed.id));
      setToast({ message: "Catatan diperbarui ✓", type: "success" });
    } else {
      const nn = { ...form, id: Date.now(), createdAt: new Date().toISOString().split("T")[0] };
      setNotes([...notes, nn]);
      setSel(nn);
      setMobView("detail");
      setToast({ message: "Catatan dibuat ✓", type: "success" });
    }
    setOpen(false);
  };

  const selectNote = (note) => {
    setSel(note);
    setMobView("detail");
  };

  // Note list item
  const NI = ({ note }) => (
    <button onClick={() => selectNote(note)}
      style={{ display:"flex", alignItems:"flex-start", gap:9, padding:"10px 12px", borderRadius:10, border:`1px solid ${sel?.id === note.id ? "rgba(124,58,237,.2)" : "rgba(124,58,237,.07)"}`, background: sel?.id === note.id ? "rgba(124,58,237,.05)" : "rgba(255,255,255,.75)", width:"100%", textAlign:"left", cursor:"pointer", transition:"all .15s", fontFamily:"inherit" }}>
      <div style={{ width:32, height:32, borderRadius:9, background:"linear-gradient(135deg,rgba(124,58,237,.08),rgba(168,85,247,.13))", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <Icon name="notes" size={14} color="#7C3AED" sw={1.75} />
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:13, fontWeight:600, color:"#1E1B4B", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", marginBottom:2 }}>{note.title}</div>
        <div style={{ fontSize:11, color:"#A78BFA" }}>{note.category}</div>
      </div>
      {note.isPinned && <Icon name="pin" size={11} color="#F59E0B" />}
    </button>
  );

  // Note detail content (shared between desktop + mobile)
  const NoteDetail = ({ note }) => (
    <>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, gap:10 }}>
        <div style={{ minWidth:0 }}>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(17px,3vw,23px)", fontWeight:800, color:"#1E1B4B", marginBottom:7, wordBreak:"break-word" }}>{note.title}</h2>
          <div style={{ display:"flex", alignItems:"center", gap:7, flexWrap:"wrap" }}>
            <Badge color="#7C3AED" bg="rgba(124,58,237,.08)">{note.category}</Badge>
            {note.createdAt && <span style={{ fontSize:11, color:"#A78BFA" }}>{formatDate(note.createdAt)}</span>}
          </div>
        </div>
        <div style={{ display:"flex", gap:6, flexShrink:0 }}>
          {[
            { fn: () => setNotes(notes.map((n) => n.id === note.id ? { ...n, isPinned: !n.isPinned } : n)), ic:"pin",   c: note.isPinned ? "#F59E0B" : "#9CA3AF" },
            { fn: () => oEdit(note),                                                                          ic:"edit",  c:"#7C3AED" },
            { fn: () => { const rem = notes.filter((n) => n.id !== note.id); setNotes(rem); setSel(rem[0] || null); setMobView("list"); setToast({ message:"Catatan dihapus", type:"success" }); }, ic:"trash", c:"#EF4444" },
          ].map((b, bi) => (
            <button key={bi} onClick={b.fn} style={{ width:32, height:32, borderRadius:8, border:"1px solid rgba(124,58,237,.1)", background:"rgba(255,255,255,.85)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all .15s" }}>
              <Icon name={b.ic} size={13} color={b.c} />
            </button>
          ))}
        </div>
      </div>
      <div style={{ height:1, background:"rgba(124,58,237,.07)", marginBottom:20 }} />
      <div style={{ fontSize:14, color:"#374151", lineHeight:1.85, whiteSpace:"pre-wrap", wordBreak:"break-word" }}>{note.content}</div>
    </>
  );

  // Left list panel (shared between desktop + mobile list view)
  const ListPanel = () => (
    <div style={{ display:"flex", flexDirection:"column", gap:9, height:"100%", overflow:"hidden" }}>
      <div style={{ position:"relative" }}>
        <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#A78BFA", pointerEvents:"none" }}><Icon name="search" size={14} /></span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari catatan..."
          style={{ width:"100%", padding:"8px 12px 8px 31px", border:"1.5px solid rgba(124,58,237,.12)", borderRadius:10, fontSize:13, fontFamily:"inherit", background:"rgba(255,255,255,.85)", outline:"none", color:"#1E1B4B" }} />
      </div>
      <Btn icon="plus" full onClick={oCreate} size="md">Catatan Baru</Btn>
      <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:5 }}>
        {pinned.length > 0 && (
          <>
            <div style={{ fontSize:10, fontWeight:700, color:"#C4B5FD", letterSpacing:".08em", textTransform:"uppercase", padding:"0 4px" }}>📌 Disematkan</div>
            {pinned.map((n) => <NI key={n.id} note={n} />)}
          </>
        )}
        {unpin.length > 0 && (
          <>
            <div style={{ fontSize:10, fontWeight:700, color:"#C4B5FD", letterSpacing:".08em", textTransform:"uppercase", padding:"4px 4px 0" }}>📝 Semua Catatan</div>
            {unpin.map((n) => <NI key={n.id} note={n} />)}
          </>
        )}
        {filt.length === 0 && (
          <p style={{ fontSize:12, color:"#A78BFA", textAlign:"center", padding:"28px 0" }}>{search ? "Tidak ditemukan" : "Belum ada catatan"}</p>
        )}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        /* Desktop: side-by-side split */
        .notes-desktop { display: grid !important; }
        .notes-mobile  { display: none  !important; }

        /* Mobile ≤768px: full-screen single-panel toggle */
        @media (max-width: 768px) {
          .notes-desktop { display: none  !important; }
          .notes-mobile  { display: flex  !important; }
        }
      `}</style>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* ── DESKTOP layout ── */}
      <div className="notes-desktop" style={{ gridTemplateColumns:"260px 1fr", gap:18, padding:32, height:"calc(100vh - 64px)" }}>
        <ListPanel />
        {sel ? (
          <Card style={{ padding:30, overflow:"auto", height:"100%" }}>
            <NoteDetail note={sel} />
          </Card>
        ) : (
          <Card style={{ height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Empty icon="notes" title="Pilih catatan" desc="Atau buat catatan baru untuk mulai menulis"
              action={<Btn icon="plus" onClick={oCreate}>Buat Catatan Baru</Btn>} />
          </Card>
        )}
      </div>

      {/* ── MOBILE layout ── */}
      <div className="notes-mobile" style={{ flexDirection:"column", height:"calc(100vh - 64px)" }}>
        {mobView === "list" ? (
          /* List view */
          <div style={{ padding:16, display:"flex", flexDirection:"column", gap:9, height:"100%", overflow:"hidden" }}>
            <ListPanel />
          </div>
        ) : (
          /* Detail view */
          <>
            {/* Back bar */}
            <div style={{ padding:"10px 16px", borderBottom:"1px solid rgba(124,58,237,.07)", background:"rgba(250,249,255,.95)", backdropFilter:"blur(12px)", flexShrink:0 }}>
              <button onClick={() => setMobView("list")}
                style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color:"#7C3AED", fontWeight:600, fontSize:13.5, cursor:"pointer", padding:"4px 0", fontFamily:"inherit" }}>
                <Icon name="chevL" size={15} color="#7C3AED" /> Semua Catatan
              </button>
            </div>
            {/* Note content */}
            <div style={{ flex:1, overflow:"auto", padding:16 }}>
              {sel ? (
                <NoteDetail note={sel} />
              ) : (
                <div style={{ height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Empty icon="notes" title="Pilih catatan" desc="Pilih dari daftar atau buat yang baru"
                    action={<Btn icon="plus" onClick={oCreate}>Buat Catatan Baru</Btn>} />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ── Modal ── */}
      <Modal isOpen={open} onClose={() => setOpen(false)} title={ed ? "Edit Catatan" : "Catatan Baru"} size="lg">
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Field label="Judul" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Judul catatan..." required />
          <Field label="Kategori" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Contoh: Matematika..." />
          <Field label="Isi Catatan" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Tulis catatanmu di sini..." multiline rows={8} required />
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <input type="checkbox" checked={form.isPinned} onChange={(e) => setForm({ ...form, isPinned: e.target.checked })} id="pin" style={{ width:15, height:15, accentColor:"#7C3AED" }} />
            <label htmlFor="pin" style={{ fontSize:13, color:"#374151", cursor:"pointer" }}>📌 Sematkan catatan ini</label>
          </div>
          <div style={{ display:"flex", gap:9, paddingTop:7, borderTop:"1px solid rgba(124,58,237,.06)" }}>
            <Btn variant="secondary" full onClick={() => setOpen(false)}>Batal</Btn>
            <Btn full onClick={save}>{ed ? "Simpan" : "Buat Catatan"}</Btn>
          </div>
        </div>
      </Modal>
    </>
  );
};
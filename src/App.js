import { useState } from "react";
import { GlobalStyle } from "./components/GlobalStyle";
import { LandingPage } from "./components/pages/LandingPage";
import { LoginPage } from "./components/pages/LoginPage";
import { Dashboard } from "./components/pages/Dashboard";
import { Tasks } from "./components/pages/Tasks";
import { CalendarPage } from "./components/pages/CalendarPage";
import { Notes } from "./components/pages/Notes";
import { Help } from "./components/pages/Help";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { useLocalStorage } from "./utils/useLocalStorage";
import { INITIAL_TASKS, INITIAL_NOTES } from "./constants/mockData";

export default function App() {
  const [state, setState]           = useState("landing");
  const [page, setPage]             = useState("dashboard");
  const [user, setUser]             = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tasks, setTasks]           = useLocalStorage("st-tasks", INITIAL_TASKS);
  const [notes, setNotes]           = useLocalStorage("st-notes", INITIAL_NOTES);

  const PT = {
    dashboard: { title:"Dashboard",    sub:"Kamis, 5 Maret 2026" },
    tasks:     { title:"Tugas",         sub:`${tasks.length} total tugas` },
    calendar:  { title:"Kalender",      sub:"Maret 2026" },
    notes:     { title:"Catatan",       sub:`${notes.length} catatan` },
    help:      { title:"Pusat Bantuan", sub:"Panduan, FAQ & Kontak" },
  };

  const handleNav = (p) => { setPage(p); setMobileOpen(false); };
  const handleLogout = () => { setState("landing"); setUser(null); setPage("dashboard"); setMobileOpen(false); };

  if (state === "landing") return <><GlobalStyle /><LandingPage onStart={() => setState("login")} /></>;
  if (state === "login")   return <><GlobalStyle /><LoginPage onLogin={u => { setUser(u); setState("app"); }} onBack={() => setState("landing")} /></>;

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard user={user} tasks={tasks} />;
    if (page === "tasks")     return <Tasks tasks={tasks} setTasks={setTasks} />;
    if (page === "calendar")  return <CalendarPage tasks={tasks} />;
    if (page === "notes")     return <Notes notes={notes} setNotes={setNotes} />;
    if (page === "help")      return <Help />;
    return <Dashboard user={user} tasks={tasks} />;
  };

  return (
    <>
      <GlobalStyle />
      {mobileOpen && <div className="mob-overlay" onClick={() => setMobileOpen(false)} />}
      <div className="app-wrap">
        <Sidebar currentPage={page} setCurrentPage={handleNav} user={user} onLogout={handleLogout} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="app-main">
          <TopBar title={PT[page].title} subtitle={PT[page].sub} user={user} onMenuToggle={() => setMobileOpen(true)} />
          <div style={{ flex:1, overflowY:"auto" }}>{renderPage()}</div>
        </div>
      </div>
    </>
  );
}
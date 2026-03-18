export const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Sora:wght@300;400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #FAF9FF; color: #1E1B4B; line-height: 1.6; -webkit-font-smoothing: antialiased; }
    h1,h2,h3,h4,h5,h6 { font-family: 'Sora', sans-serif; line-height: 1.15; letter-spacing: -0.025em; }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-thumb { background: #DDD6FE; border-radius: 3px; }
    button, input, textarea, select { font-family: inherit; }
    a { text-decoration: none; color: inherit; }

    /* ── Animations ──────────────────────────────── */
    @keyframes fadeUp   { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes scaleIn  { from{opacity:0;transform:scale(0.94) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
    @keyframes slideR   { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
    @keyframes spin     { to{transform:rotate(360deg)} }
    @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    @keyframes floatB   { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-18px) scale(1.04)} }
    @keyframes drift    { 0%,100%{transform:translate(0,0) rotate(0deg)} 33%{transform:translate(30px,-20px) rotate(4deg)} 66%{transform:translate(-15px,15px) rotate(-3deg)} }
    @keyframes gradMove { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
    @keyframes pulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.15)} }
    @keyframes marquee  { from{transform:translateX(0)} to{transform:translateX(-50%)} }

    .au  { animation: fadeUp  0.55s cubic-bezier(.16,1,.3,1) both; }
    .ai  { animation: fadeIn  0.4s ease both; }
    .asi { animation: scaleIn 0.35s cubic-bezier(.16,1,.3,1) both; }
    .asr { animation: slideR  0.4s cubic-bezier(.16,1,.3,1) both; }
    .stagger>*:nth-child(1){animation-delay:0ms}
    .stagger>*:nth-child(2){animation-delay:80ms}
    .stagger>*:nth-child(3){animation-delay:160ms}
    .stagger>*:nth-child(4){animation-delay:240ms}
    .stagger>*:nth-child(5){animation-delay:320ms}
    .stagger>*:nth-child(6){animation-delay:400ms}
    .ch { transition:transform .2s ease,box-shadow .2s ease; }
    .ch:hover { transform:translateY(-3px); box-shadow:0 16px 40px rgba(124,58,237,.13); }
    .gt  { background:linear-gradient(135deg,#7C3AED,#A855F7,#06B6D4); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    .gta { background:linear-gradient(135deg,#F43F5E,#A855F7,#7C3AED); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
    details summary { list-style:none; }
    details summary::-webkit-details-marker { display:none; }

    /* ═══════════════════════════════════════════════════ */
    /*  APP SHELL                                          */
    /* ═══════════════════════════════════════════════════ */

    /* app-wrap = outer flex container */
    .app-wrap  { display:flex; min-height:100vh; background:#FAF9FF; }
    /* app-main = right side (content area) */
    .app-main  { margin-left:260px; flex:1; display:flex; flex-direction:column; min-height:100vh; min-width:0; }

    /* ── Sidebar ──────────────────────────────── */
    /* "sidebar" is what Sidebar.jsx actually uses */
    .sidebar {
      width:260px; height:100vh; background:#fff;
      border-right:1px solid rgba(124,58,237,.07);
      display:flex; flex-direction:column; padding:24px 16px;
      position:fixed; left:0; top:0; z-index:50;
      transition:transform .3s cubic-bezier(.16,1,.3,1);
    }
    /* Close button inside sidebar — hidden on desktop */
    .sidebar .hamburger    { display:none !important; }
    /* "hamburger-btn" in TopBar — hidden on desktop */
    .hamburger-btn         { display:none !important; }
    /* "mob-overlay" from App.jsx */
    .mob-overlay           { display:none; }

    /* ── Page padding ──────────────────────────── */
    .page-pad { padding: 28px 32px; }

    /* ─── Landing sections ─────────────────────── */
    .land-section { padding: clamp(56px,8vw,96px) clamp(16px,5vw,48px); }
    .land-stats   { display:flex; }

    /* ─── Navbar ───────────────────────────────── */
    .land-nav          { padding: 0 clamp(16px,4vw,48px); }
    .land-nav-links    { display:flex; align-items:center; }
    .land-hamburger    { display:none !important; }
    .land-login-btn    { display:inline-block; }

    /* ─── Landing grids ────────────────────────── */
    .land-feat-grid    { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
    .land-steps        { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
    .land-testi        { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
    .land-footer-grid  { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:32px; }

    /* ─── Dashboard grids ──────────────────────── */
    .dash-stats        { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:20px; }
    .dash-row1         { display:grid; grid-template-columns:2fr 1fr;       gap:20px; margin-bottom:20px; }
    .dash-row2         { display:grid; grid-template-columns:1fr 1.6fr;     gap:20px; }
    /* legacy aliases */
    .grid-stats        { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-bottom:20px; }
    .grid-chart-main   { display:grid; grid-template-columns:2fr 1fr;       gap:20px; margin-bottom:20px; }
    .grid-chart-bottom { display:grid; grid-template-columns:1fr 1.6fr;     gap:20px; }

    /* ─── Calendar ─────────────────────────────── */
    .cal-grid, .cal-wrap   { display:grid; grid-template-columns:1fr 295px; gap:22px; }
    .cal-sidebar           { display:flex; flex-direction:column; gap:14px; }
    .cal-mobile-detail,
    .cal-mob-detail        { display:none; }

    /* ─── Help ─────────────────────────────────── */
    .guide-grid        { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
    .contact-grid      { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:24px; }
    .topic-grid        { display:grid; grid-template-columns:1fr 1fr; gap:8px;  }

    /* ─── Login ────────────────────────────────── */
    .login-card        { display:grid; grid-template-columns:1fr 1fr; }
    .login-left        { display:flex; }
    .login-right       { padding: clamp(28px,4vw,48px) clamp(24px,3.5vw,42px); }

    /* ─── Notes ─────────────────────────────────── */
    .notes-wrap { display:grid; grid-template-columns:260px 1fr; gap:18px; height:calc(100vh - 64px); overflow:hidden; }
    .notes-mob  { display:none; }

    /* ═══════════════════════════════════════════════════ */
    /*  TABLET  ≤ 1024px                                   */
    /* ═══════════════════════════════════════════════════ */
    @media (max-width: 1024px) {
      .dash-stats, .grid-stats   { grid-template-columns: repeat(2,1fr); gap:12px; }
      .dash-row1, .grid-chart-main { grid-template-columns: 1fr; }
      .dash-row2, .grid-chart-bottom { grid-template-columns: 1fr; }
      .cal-grid, .cal-wrap     { grid-template-columns: 1fr; }
      .cal-sidebar             { display:none !important; }
      .cal-mobile-detail,
      .cal-mob-detail          { display:block !important; }
      .land-feat-grid      { grid-template-columns: repeat(2,1fr); }
      .land-testi          { grid-template-columns: repeat(2,1fr); }
      .land-footer-grid    { grid-template-columns: 1fr 1fr; gap:24px; }
      .login-card          { grid-template-columns: 1fr 1.2fr; }
    }

    /* ═══════════════════════════════════════════════════ */
    /*  MOBILE  ≤ 768px                                    */
    /* ═══════════════════════════════════════════════════ */
    @media (max-width: 768px) {
      /* Sidebar: slide off-screen, open when .open added */
      .sidebar            { transform: translateX(-100%); }
      .sidebar.open       { transform: translateX(0); }

      /* Mobile overlay */
      .mob-overlay        { display:block; position:fixed; inset:0; background:rgba(30,27,75,.45); backdrop-filter:blur(4px); z-index:49; }

      /* Content full width */
      .app-main           { margin-left: 0 !important; }

      /* Show hamburger button in TopBar */
      .hamburger-btn      { display:flex !important; }

      /* Show close button inside sidebar */
      .sidebar .hamburger { display:flex !important; }

      /* Page grids → stack */
      .dash-stats, .grid-stats   { grid-template-columns: repeat(2,1fr); gap:10px; }
      .dash-row1, .grid-chart-main { grid-template-columns: 1fr; }
      .dash-row2, .grid-chart-bottom { grid-template-columns: 1fr; }
      .guide-grid        { grid-template-columns: 1fr; }
      .contact-grid      { grid-template-columns: 1fr; }
      .page-pad          { padding: 14px 16px; }

      /* Landing page */
      .land-nav-links    { display:none !important; }
      .land-hamburger    { display:flex !important; }
      .land-login-btn    { display:none; }
      .land-feat-grid    { grid-template-columns: 1fr; }
      .land-steps        { grid-template-columns: 1fr; }
      .land-testi        { grid-template-columns: 1fr; }
      .land-footer-grid  { grid-template-columns: 1fr 1fr; gap:20px; }
      .land-section      { padding: clamp(40px,7vw,72px) clamp(14px,4vw,28px); }

      /* Login: hide left panel, show form only */
      .login-card        { grid-template-columns: 1fr; }
      .login-left        { display:none !important; }
      .login-right       { padding: 28px 20px; }

      /* Notes: switch to mobile layout */
      .notes-wrap        { display:none !important; }
      .notes-mob         { display:flex !important; }

      /* Help */
      .help-tabs         { flex-wrap: wrap; }
    }

    /* ═══════════════════════════════════════════════════ */
    /*  SMALL MOBILE  ≤ 480px                              */
    /* ═══════════════════════════════════════════════════ */
    @media (max-width: 480px) {
      .dash-stats, .grid-stats { grid-template-columns: 1fr 1fr; gap:8px; }
      .topic-grid        { grid-template-columns: 1fr; }
      .land-footer-grid  { grid-template-columns: 1fr; gap:20px; }
      .page-pad          { padding: 12px; }
    }
  `}</style>
);
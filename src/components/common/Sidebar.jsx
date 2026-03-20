const s = {
  sidebar: {
    width: "220px",
    minHeight: "100vh",
    background: "#fff",
    borderRight: "1px solid #e5e5ea",
    display: "flex",
    flexDirection: "column",
    padding: "24px 0",
    flexShrink: 0,
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "0 20px",
    marginBottom: "6px",
  },
  brand: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#1a1a2e",
    letterSpacing: "-0.3px",
  },
  roleBadge: (color) => ({
    display: "inline-block",
    padding: "2px 10px",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.5px",
    margin: "0 20px 20px",
    background: color === "blue" ? "#eef0fd" : color === "green" ? "#f0fdf4" : "#fff7ed",
    color: color === "blue" ? "#4361ee" : color === "green" ? "#16a34a" : "#ea580c",
    border: `1px solid ${color === "blue" ? "#dde1fa" : color === "green" ? "#dcfce7" : "#fed7aa"}`,
  }),
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: 1,
  },
  navBtn: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: active ? 600 : 400,
    fontFamily: "inherit",
    border: "none",
    borderLeft: active ? "3px solid #4361ee" : "3px solid transparent",
    cursor: "pointer",
    transition: "all 0.12s ease",
    background: active ? "#f5f7ff" : "transparent",
    color: active ? "#4361ee" : "#5a5a72",
    textAlign: "left",
  }),
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    fontSize: "14px",
    fontFamily: "inherit",
    border: "none",
    cursor: "pointer",
    background: "transparent",
    color: "#5a5a72",
    textAlign: "left",
    transition: "color 0.12s ease",
  },
};

const ICONS = {
  Dashboard: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  "My Policy": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2L3 7v5c0 7.18 3.84 11.5 9 13 5.16-1.5 9-5.82 9-13V7l-9-5z"/></svg>,
  "My Claims": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="18" rx="0"/><path d="M8 7h8M8 11h8M8 15h4"/></svg>,
  Notifications: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Overview: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  "Live Events": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Queue: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Workers: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  "Zone Analytics": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 0 0-16 0c0 3 2.7 7 8 11.7z"/></svg>,
  "Risk Forecast": <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Payouts: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="18" rx="0"/><path d="M2 9h20M8 15h2"/></svg>,
};

function Sidebar({ screens, selected, onSelect, roleBadge, roleBadgeColor, onLogout }) {
  return (
    <div style={s.sidebar}>
      <div style={s.logoRow}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="1.5">
          <path d="M12 2L3 7v5c0 7.18 3.84 11.5 9 13 5.16-1.5 9-5.82 9-13V7l-9-5z"/>
        </svg>
        <span style={s.brand}>GigFinance</span>
      </div>
      <div style={s.roleBadge(roleBadgeColor)}>{roleBadge}</div>

      <nav style={s.nav}>
        {screens.map((screen) => (
          <button
            key={screen}
            style={s.navBtn(selected === screen)}
            onClick={() => onSelect(screen)}
            onMouseEnter={(e) => {
              if (selected !== screen) { e.currentTarget.style.background = "#f8f8fa"; }
            }}
            onMouseLeave={(e) => {
              if (selected !== screen) { e.currentTarget.style.background = "transparent"; }
            }}
          >
            {ICONS[screen] || ICONS.Overview}
            {screen}
          </button>
        ))}
      </nav>

      <button
        style={s.logoutBtn}
        onClick={onLogout}
        onMouseEnter={(e) => { e.currentTarget.style.color = "#dc2626"; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = "#5a5a72"; }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;

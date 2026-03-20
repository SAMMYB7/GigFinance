const s = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  greeting: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e" },
  date: { fontSize: "14px", color: "#9898a9" },
  alertBanner: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 20px", background: "#fff7ed", border: "1px solid #fed7aa",
    marginBottom: "24px",
  },
  alertLeft: { display: "flex", alignItems: "center", gap: "12px" },
  alertIcon: { color: "#ea580c" },
  alertTitle: { fontSize: "14px", fontWeight: 600, color: "#1a1a2e" },
  alertSub: { fontSize: "12px", color: "#5a5a72" },
  processingBadge: {
    display: "flex", alignItems: "center", gap: "6px",
    padding: "4px 12px", background: "#fff", border: "1px solid #e5e5ea",
    fontSize: "11px", fontWeight: 700, color: "#ea580c", letterSpacing: "0.3px",
  },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: {
    background: "#fff", border: "1px solid #e5e5ea", padding: "20px",
  },
  statValue: (color) => ({ fontSize: "28px", fontWeight: 700, color: color || "#1a1a2e", letterSpacing: "-0.5px" }),
  statLabel: { fontSize: "13px", color: "#1a1a2e", fontWeight: 500, marginTop: "4px" },
  statSub: { fontSize: "12px", color: "#9898a9", marginTop: "2px" },
  card: {
    background: "#fff", border: "1px solid #e5e5ea", padding: "24px", marginBottom: "16px",
  },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  claimRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "12px 0", borderBottom: "1px solid #f0f0f5",
    fontSize: "13px", color: "#5a5a72",
  },
  badge: (color) => ({
    display: "inline-block", padding: "2px 8px",
    fontSize: "11px", fontWeight: 700,
    background: color === "green" ? "#f0fdf4" : "#fff7ed",
    color: color === "green" ? "#16a34a" : "#ea580c",
    border: `1px solid ${color === "green" ? "#dcfce7" : "#fed7aa"}`,
  }),
};

function DashboardScreen({ session, selectedPlan, totalPaid, claims }) {
  const today = new Date();
  const dateStr = today.toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" });
  const hour = today.getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.greeting}>{greet}, {session.name} 👋</div>
        <div style={s.date}>{dateStr}</div>
      </div>

      {/* Alert Banner */}
      <div style={s.alertBanner}>
        <div style={s.alertLeft}>
          <div style={s.alertIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div>
            <div style={s.alertTitle}>Heavy Rain Alert — Kondapur Zone</div>
            <div style={s.alertSub}>Rainfall 73mm/hr detected. Your claim is being processed automatically.</div>
          </div>
        </div>
        <div style={s.processingBadge}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round">
            <path d="M21 12a9 9 0 1 1-6.22-8.56"/>
          </svg>
          PROCESSING...
        </div>
      </div>

      {/* Stat Cards */}
      <div style={s.statsGrid}>
        <div style={s.statCard}>
          <div style={s.statValue("#4361ee")}>₹{selectedPlan.weeklyLimit.toLocaleString()}</div>
          <div style={s.statLabel}>Coverage This Week</div>
          <div style={s.statSub}>Standard Plan active</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#16a34a")}>₹{totalPaid.toLocaleString()}</div>
          <div style={s.statLabel}>Total Earnings Protected</div>
          <div style={s.statSub}>across {claims.length} claims</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#1a1a2e")}>₹{selectedPlan.premium}</div>
          <div style={s.statLabel}>Premium This Week</div>
          <div style={s.statSub}>renewed last Sunday</div>
        </div>
      </div>

      {/* Recent Claims */}
      <div style={s.card}>
        <div style={s.cardTitle}>Recent Claims</div>
        {claims.slice(0, 5).map((c, i) => (
          <div key={i} style={s.claimRow}>
            <span style={{ fontWeight: 600, color: "#1a1a2e" }}>{c.event}</span>
            <span>{c.zone}</span>
            <span>{c.hours}h</span>
            <span style={{ fontWeight: 600, color: "#1a1a2e" }}>₹{c.amount}</span>
            <span style={s.badge(c.status === "PAID" ? "green" : "orange")}>{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardScreen;

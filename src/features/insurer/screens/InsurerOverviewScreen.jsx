const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "20px" },
  statValue: (color) => ({ fontSize: "28px", fontWeight: 700, color: color || "#1a1a2e" }),
  statLabel: { fontSize: "13px", color: "#5a5a72", marginTop: "4px" },
  statSub: { fontSize: "12px", color: "#9898a9", marginTop: "2px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  barGroup: { marginBottom: "20px" },
  barLabel: { display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#5a5a72", marginBottom: "6px" },
  barTrack: { width: "100%", height: "24px", background: "#f0f0f5", overflow: "hidden" },
  barFill: (pct, color) => ({ height: "100%", width: `${pct}%`, background: color }),
  note: { fontSize: "13px", color: "#5a5a72", marginTop: "16px" },
};

function InsurerOverviewScreen() {
  const premiums = 124800;
  const claims = 88400;
  const ratio = Math.round((claims / premiums) * 100);
  const surplus = premiums - claims;

  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Insurer Overview</div>

      <div style={s.statsGrid}>
        <div style={s.statCard}>
          <div style={s.statValue("#4361ee")}>₹{(premiums / 100).toLocaleString()}</div>
          <div style={s.statLabel}>Premiums Collected</div>
          <div style={s.statSub}>this month</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#ea580c")}>₹{(claims / 100).toLocaleString()}</div>
          <div style={s.statLabel}>Claims Paid</div>
          <div style={s.statSub}>this month</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#16a34a")}>{ratio}%</div>
          <div style={s.statLabel}>Loss Ratio</div>
          <div style={s.statSub}>Healthy range: 60-80%</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#1a1a2e")}>₹{(surplus / 100).toLocaleString()}</div>
          <div style={s.statLabel}>Net Surplus</div>
          <div style={s.statSub}>this month</div>
        </div>
      </div>

      <div style={s.card}>
        <div style={s.cardTitle}>Premiums vs Claims — This Month</div>
        <div style={s.barGroup}>
          <div style={s.barLabel}><span>Premiums</span><span style={{ fontWeight: 600, color: "#1a1a2e" }}>₹1,24,800</span></div>
          <div style={s.barTrack}><div style={s.barFill(100, "#4361ee")} /></div>
        </div>
        <div style={s.barGroup}>
          <div style={s.barLabel}><span>Claims</span><span style={{ fontWeight: 600, color: "#1a1a2e" }}>₹88,400</span></div>
          <div style={s.barTrack}><div style={s.barFill(Math.round((claims / premiums) * 100), "#ea580c")} /></div>
        </div>
        <div style={s.note}>Loss Ratio: {ratio}% — within healthy range (target: 60–80%)</div>
      </div>
    </div>
  );
}

export default InsurerOverviewScreen;

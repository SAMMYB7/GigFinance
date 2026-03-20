const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "20px" },
  statValue: (color) => ({ fontSize: "28px", fontWeight: 700, color: color || "#1a1a2e" }),
  statLabel: { fontSize: "13px", color: "#5a5a72", marginTop: "4px" },
  statSub: { fontSize: "12px", color: "#9898a9", marginTop: "4px" },
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : "#fef2f2", color: color === "green" ? "#16a34a" : "#dc2626", border: `1px solid ${color === "green" ? "#dcfce7" : "#fecaca"}` }),
  row: { display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "16px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  // Chart
  chartArea: { display: "flex", alignItems: "flex-end", gap: "6px", height: "180px" },
  bar: (h) => ({ flex: 1, height: `${h}%`, background: "#4361ee", transition: "height 0.3s ease", cursor: "default" }),
  barLabel: { fontSize: "10px", color: "#9898a9", textAlign: "center" },
  // Metrics
  metricRow: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0f5", fontSize: "13px" },
  progressTrack: { width: "100%", height: "6px", background: "#f0f0f5", overflow: "hidden", marginTop: "6px" },
  progressFill: (pct, color) => ({ height: "100%", width: `${pct}%`, background: color }),
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const VALS = [44, 52, 31, 67, 73, 56, 61];
const METRICS = [
  { label: "Rain", value: 58, color: "#4361ee" },
  { label: "AQI", value: 24, color: "#ea580c" },
  { label: "Curfew", value: 18, color: "#9898a9" },
];

function AdminDashboardScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Admin Overview</div>

      <div style={s.statsGrid}>
        <div style={s.statCard}>
          <div style={s.statValue("#4361ee")}>247</div>
          <div style={s.statLabel}>Active Policies</div>
          <div style={s.statSub}>↑ 12 this week</div>
        </div>
        <div style={s.statCard}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={s.statValue("#dc2626")}>3</span>
            <span style={{ width: "8px", height: "8px", background: "#dc2626", display: "inline-block" }} />
          </div>
          <div style={s.statLabel}>Live Disruptions</div>
        </div>
        <div style={s.statCard}>
          <div style={s.statValue("#16a34a")}>₹38,400</div>
          <div style={s.statLabel}>Payout This Week</div>
        </div>
        <div style={s.statCard}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={s.statValue("#1a1a2e")}>71%</div>
            <span style={s.badge("green")}>HEALTHY</span>
          </div>
          <div style={s.statLabel}>Loss Ratio</div>
        </div>
      </div>

      <div style={s.row}>
        <div style={s.card}>
          <div style={s.cardTitle}>Claims Per Day</div>
          <div style={s.chartArea}>
            {VALS.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%", gap: "6px" }}>
                <div style={s.bar(v)} />
                <div style={s.barLabel}>{DAYS[i]}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Event Types</div>
          {METRICS.map((m) => (
            <div key={m.label}>
              <div style={s.metricRow}>
                <span style={{ color: "#1a1a2e", fontWeight: 500 }}>{m.label}</span>
                <span style={{ fontWeight: 600, color: "#1a1a2e" }}>{m.value}%</span>
              </div>
              <div style={s.progressTrack}>
                <div style={s.progressFill(m.value, m.color)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardScreen;

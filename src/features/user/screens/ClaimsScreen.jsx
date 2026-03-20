const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px", marginBottom: "16px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "16px" },
  statValue: (color) => ({ fontSize: "24px", fontWeight: 700, color: color || "#1a1a2e" }),
  statLabel: { fontSize: "13px", color: "#5a5a72", marginTop: "4px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "11px", fontWeight: 700, color: "#9898a9", letterSpacing: "0.8px", textTransform: "uppercase", padding: "10px 14px", borderBottom: "1px solid #e5e5ea" },
  td: (i) => ({ padding: "12px 14px", fontSize: "13px", color: "#5a5a72", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  tdBold: (i) => ({ padding: "12px 14px", fontSize: "13px", fontWeight: 600, color: "#1a1a2e", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "11px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : "#fff7ed", color: color === "green" ? "#16a34a" : "#ea580c", border: `1px solid ${color === "green" ? "#dcfce7" : "#fed7aa"}` }),
  total: { marginTop: "16px", padding: "12px 14px", background: "#f5f7ff", border: "1px solid #dde1fa", fontSize: "14px", fontWeight: 700, color: "#4361ee" },
};

function ClaimsScreen({ claims, totalPaid }) {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>My Claims</div>
      <div style={s.statsGrid}>
        <div style={s.statCard}><div style={s.statValue("#4361ee")}>{claims.length}</div><div style={s.statLabel}>Total Claims</div></div>
        <div style={s.statCard}><div style={s.statValue("#16a34a")}>₹{totalPaid.toLocaleString()}</div><div style={s.statLabel}>Total Paid</div></div>
        <div style={s.statCard}><div style={s.statValue("#1a1a2e")}>Settled</div><div style={s.statLabel}>Latest Status</div></div>
      </div>
      <div style={s.card}>
        <table style={s.table}>
          <thead>
            <tr><th style={s.th}>Event</th><th style={s.th}>Zone</th><th style={s.th}>Hours</th><th style={s.th}>Amount</th><th style={s.th}>Status</th></tr>
          </thead>
          <tbody>
            {claims.map((c, i) => (
              <tr key={i}>
                <td style={s.tdBold(i)}>{c.event}</td>
                <td style={s.td(i)}>{c.zone}</td>
                <td style={s.td(i)}>{c.hours}h</td>
                <td style={s.tdBold(i)}>₹{c.amount}</td>
                <td style={s.td(i)}><span style={s.badge(c.status === "PAID" ? "green" : "orange")}>{c.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={s.total}>Total Paid This Week: ₹{totalPaid.toLocaleString()}</div>
      </div>
    </div>
  );
}

export default ClaimsScreen;

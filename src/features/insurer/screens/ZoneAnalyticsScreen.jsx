const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px", marginBottom: "16px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "11px", fontWeight: 700, color: "#9898a9", letterSpacing: "0.8px", textTransform: "uppercase", padding: "10px 14px", borderBottom: "1px solid #e5e5ea" },
  td: (i) => ({ padding: "12px 14px", fontSize: "13px", color: "#5a5a72", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  tdBold: (i) => ({ padding: "12px 14px", fontSize: "13px", fontWeight: 600, color: "#1a1a2e", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : color === "red" ? "#fef2f2" : "#fff7ed", color: color === "green" ? "#16a34a" : color === "red" ? "#dc2626" : "#ea580c", border: `1px solid ${color === "green" ? "#dcfce7" : color === "red" ? "#fecaca" : "#fed7aa"}` }),
  barTrack: { width: "60px", height: "4px", background: "#f0f0f5", overflow: "hidden", display: "inline-block", verticalAlign: "middle", marginLeft: "8px" },
  barFill: (pct, color) => ({ height: "100%", width: `${pct}%`, background: color }),
};

const ZONES = [
  { zone: "Kondapur", workers: 48, activePolicies: 42, claims: 18, payouts: "₹21,600", risk: "High", riskColor: "red" },
  { zone: "Gachibowli", workers: 35, activePolicies: 31, claims: 12, payouts: "₹14,400", risk: "Medium", riskColor: "orange" },
  { zone: "Madhapur", workers: 52, activePolicies: 47, claims: 22, payouts: "₹26,400", risk: "High", riskColor: "red" },
  { zone: "Kukatpally", workers: 28, activePolicies: 24, claims: 6, payouts: "₹7,200", risk: "Low", riskColor: "green" },
  { zone: "Hitech City", workers: 41, activePolicies: 38, claims: 15, payouts: "₹18,000", risk: "Medium", riskColor: "orange" },
  { zone: "Banjara Hills", workers: 22, activePolicies: 18, claims: 4, payouts: "₹4,800", risk: "Low", riskColor: "green" },
];

function ZoneAnalyticsScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Zone Analytics</div>
      <div style={s.card}>
        <div style={s.cardTitle}>Zone-wise Breakdown — Hyderabad</div>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Zone</th><th style={s.th}>Workers</th><th style={s.th}>Active Policies</th>
              <th style={s.th}>Claims</th><th style={s.th}>Payouts</th><th style={s.th}>Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {ZONES.map((z, i) => (
              <tr key={z.zone}>
                <td style={s.tdBold(i)}>{z.zone}</td>
                <td style={s.td(i)}>{z.workers}</td>
                <td style={s.td(i)}>{z.activePolicies}</td>
                <td style={s.td(i)}>{z.claims}</td>
                <td style={s.tdBold(i)}>{z.payouts}</td>
                <td style={s.td(i)}>
                  <span style={s.badge(z.riskColor)}>{z.risk.toUpperCase()}</span>
                  <span style={s.barTrack}><span style={s.barFill(z.risk === "High" ? 90 : z.risk === "Medium" ? 55 : 25, z.riskColor === "red" ? "#dc2626" : z.riskColor === "orange" ? "#ea580c" : "#16a34a")} /></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ZoneAnalyticsScreen;

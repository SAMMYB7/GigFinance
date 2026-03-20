const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "11px", fontWeight: 700, color: "#9898a9", letterSpacing: "0.8px", textTransform: "uppercase", padding: "10px 14px", borderBottom: "1px solid #e5e5ea" },
  td: (i) => ({ padding: "12px 14px", fontSize: "13px", color: "#5a5a72", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  tdBold: (i) => ({ padding: "12px 14px", fontSize: "13px", fontWeight: 600, color: "#1a1a2e", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : color === "red" ? "#fef2f2" : "#fff7ed", color: color === "green" ? "#16a34a" : color === "red" ? "#dc2626" : "#ea580c", border: `1px solid ${color === "green" ? "#dcfce7" : color === "red" ? "#fecaca" : "#fed7aa"}` }),
  scoreBar: (score) => ({ display: "inline-block", width: "60px", height: "4px", background: "#f0f0f5", verticalAlign: "middle", marginLeft: "8px", overflow: "hidden" }),
  scoreFill: (score) => ({ height: "100%", width: `${score * 100}%`, background: score > 0.7 ? "#dc2626" : "#16a34a" }),
  note: { marginTop: "16px", padding: "12px 14px", background: "#fef2f2", border: "1px solid #fecaca", fontSize: "13px", color: "#dc2626" },
};

const ROWS = [
  { user: "Ravi Kumar", event: "Rain", zone: "Kondapur", amount: 480, score: 0.33, status: "PAID" },
  { user: "Priya Sharma", event: "Curfew", zone: "Gachibowli", amount: 600, score: 0.81, status: "FLAGGED" },
  { user: "Amit Patel", event: "Rain", zone: "Madhapur", amount: 320, score: 0.15, status: "PAID" },
  { user: "Kavya Reddy", event: "AQI", zone: "Kukatpally", amount: 240, score: 0.92, status: "BLOCKED" },
];

function QueueScreen() {
  const getStatusColor = (st) => st === "PAID" ? "green" : st === "FLAGGED" ? "orange" : "red";

  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Queue — Claims + Fraud</div>
      <div style={s.card}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Worker</th><th style={s.th}>Event</th><th style={s.th}>Zone</th>
              <th style={s.th}>Amount</th><th style={s.th}>Fraud Score</th><th style={s.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={i}>
                <td style={s.tdBold(i)}>{r.user}</td>
                <td style={s.td(i)}>{r.event}</td>
                <td style={s.td(i)}>{r.zone}</td>
                <td style={s.tdBold(i)}>₹{r.amount}</td>
                <td style={s.td(i)}>
                  <span style={s.badge(r.score > 0.7 ? "red" : "green")}>{r.score}</span>
                  <span style={s.scoreBar(r.score)}><span style={s.scoreFill(r.score)} /></span>
                </td>
                <td style={s.td(i)}><span style={s.badge(getStatusColor(r.status))}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={s.note}>⚠ Fraud Score &gt; 0.7 → Automatically FLAGGED for review</div>
      </div>
    </div>
  );
}

export default QueueScreen;

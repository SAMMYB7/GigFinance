const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "20px" },
  statValue: (color) => ({ fontSize: "28px", fontWeight: 700, color: color || "#1a1a2e" }),
  statLabel: { fontSize: "13px", color: "#5a5a72", marginTop: "4px" },
  statSub: { fontSize: "12px", color: "#9898a9", marginTop: "2px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "11px", fontWeight: 700, color: "#9898a9", letterSpacing: "0.8px", textTransform: "uppercase", padding: "10px 14px", borderBottom: "1px solid #e5e5ea" },
  td: (i) => ({ padding: "12px 14px", fontSize: "13px", color: "#5a5a72", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  tdBold: (i) => ({ padding: "12px 14px", fontSize: "13px", fontWeight: 600, color: "#1a1a2e", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : color === "orange" ? "#fff7ed" : "#eef0fd", color: color === "green" ? "#16a34a" : color === "orange" ? "#ea580c" : "#4361ee", border: `1px solid ${color === "green" ? "#dcfce7" : color === "orange" ? "#fed7aa" : "#dde1fa"}` }),
};

const PAYOUTS = [
  { id: "GF-2026-001", worker: "Ravi Kumar", zone: "Kondapur", event: "Rain", hours: 4, amount: "₹480", date: "Mar 20", status: "SETTLED", statusColor: "green" },
  { id: "GF-2026-002", worker: "Priya Sharma", zone: "Gachibowli", event: "Curfew", hours: 5, amount: "₹600", date: "Mar 19", status: "SETTLED", statusColor: "green" },
  { id: "GF-2026-003", worker: "Amit Patel", zone: "Madhapur", event: "Rain", hours: 2, amount: "₹240", date: "Mar 20", status: "PROCESSING", statusColor: "orange" },
  { id: "GF-2026-004", worker: "Kavya Reddy", zone: "Kukatpally", event: "AQI", hours: 3, amount: "₹360", date: "Mar 18", status: "SETTLED", statusColor: "green" },
  { id: "GF-2026-005", worker: "Suresh Nair", zone: "Kondapur", event: "Rain", hours: 6, amount: "₹720", date: "Mar 17", status: "SETTLED", statusColor: "green" },
  { id: "GF-2026-006", worker: "Neha Gupta", zone: "Madhapur", event: "Curfew", hours: 4, amount: "₹480", date: "Mar 17", status: "FLAGGED", statusColor: "blue" },
];

function PayoutsScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Payouts</div>

      <div style={s.statsGrid}>
        <div style={s.statCard}><div style={s.statValue("#4361ee")}>₹88,400</div><div style={s.statLabel}>Total Paid</div><div style={s.statSub}>this month</div></div>
        <div style={s.statCard}><div style={s.statValue("#16a34a")}>142</div><div style={s.statLabel}>Claims Settled</div><div style={s.statSub}>this month</div></div>
        <div style={s.statCard}><div style={s.statValue("#ea580c")}>8</div><div style={s.statLabel}>Processing</div><div style={s.statSub}>in queue</div></div>
        <div style={s.statCard}><div style={s.statValue("#9898a9")}>3</div><div style={s.statLabel}>Flagged</div><div style={s.statSub}>under review</div></div>
      </div>

      <div style={s.card}>
        <div style={s.cardTitle}>Recent Payouts</div>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Txn ID</th><th style={s.th}>Worker</th><th style={s.th}>Zone</th>
              <th style={s.th}>Event</th><th style={s.th}>Hours</th><th style={s.th}>Amount</th>
              <th style={s.th}>Date</th><th style={s.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {PAYOUTS.map((p, i) => (
              <tr key={p.id}>
                <td style={s.td(i)}>{p.id}</td>
                <td style={s.tdBold(i)}>{p.worker}</td>
                <td style={s.td(i)}>{p.zone}</td>
                <td style={s.td(i)}>{p.event}</td>
                <td style={s.td(i)}>{p.hours}h</td>
                <td style={s.tdBold(i)}>{p.amount}</td>
                <td style={s.td(i)}>{p.date}</td>
                <td style={s.td(i)}><span style={s.badge(p.statusColor)}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PayoutsScreen;

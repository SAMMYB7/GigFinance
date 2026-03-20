const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "11px", fontWeight: 700, color: "#9898a9", letterSpacing: "0.8px", textTransform: "uppercase", padding: "10px 14px", borderBottom: "1px solid #e5e5ea" },
  td: (i) => ({ padding: "12px 14px", fontSize: "13px", color: "#5a5a72", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  tdBold: (i) => ({ padding: "12px 14px", fontSize: "13px", fontWeight: 600, color: "#1a1a2e", borderBottom: "1px solid #f0f0f5", background: i % 2 === 0 ? "#fafafa" : "#fff" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : "#fef2f2", color: color === "green" ? "#16a34a" : "#dc2626", border: `1px solid ${color === "green" ? "#dcfce7" : "#fecaca"}` }),
  statsRow: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" },
  statCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "16px" },
  statValue: (color) => ({ fontSize: "24px", fontWeight: 700, color: color || "#1a1a2e" }),
  statLabel: { fontSize: "13px", color: "#5a5a72", marginTop: "4px" },
};

const WORKERS = [
  { name: "Ravi Kumar", platform: "Swiggy", zone: "Kondapur", claims: 6, status: "Active", earnings: "₹4,847" },
  { name: "Priya Sharma", platform: "Zomato", zone: "Gachibowli", claims: 3, status: "Active", earnings: "₹2,100" },
  { name: "Amit Patel", platform: "Swiggy", zone: "Madhapur", claims: 8, status: "Active", earnings: "₹6,240" },
  { name: "Kavya Reddy", platform: "Zomato", zone: "Kukatpally", claims: 2, status: "Inactive", earnings: "₹960" },
  { name: "Suresh Nair", platform: "Swiggy", zone: "Kondapur", claims: 5, status: "Active", earnings: "₹3,600" },
];

function WorkersScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Workers</div>
      <div style={s.statsRow}>
        <div style={s.statCard}><div style={s.statValue("#4361ee")}>{WORKERS.length}</div><div style={s.statLabel}>Total Workers</div></div>
        <div style={s.statCard}><div style={s.statValue("#16a34a")}>{WORKERS.filter(w => w.status === "Active").length}</div><div style={s.statLabel}>Active</div></div>
        <div style={s.statCard}><div style={s.statValue("#9898a9")}>{WORKERS.filter(w => w.status === "Inactive").length}</div><div style={s.statLabel}>Inactive</div></div>
      </div>
      <div style={s.card}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Name</th><th style={s.th}>Platform</th><th style={s.th}>Zone</th>
              <th style={s.th}>Claims</th><th style={s.th}>Earnings</th><th style={s.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {WORKERS.map((w, i) => (
              <tr key={i}>
                <td style={s.tdBold(i)}>{w.name}</td>
                <td style={s.td(i)}>{w.platform}</td>
                <td style={s.td(i)}>{w.zone}</td>
                <td style={s.td(i)}>{w.claims}</td>
                <td style={s.tdBold(i)}>{w.earnings}</td>
                <td style={s.td(i)}><span style={s.badge(w.status === "Active" ? "green" : "red")}>{w.status.toUpperCase()}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WorkersScreen;

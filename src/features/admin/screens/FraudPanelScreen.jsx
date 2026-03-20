const rows = [
  { user: "Rider One", event: "Rain", amount: 480, score: 0.33, status: "PAID" },
  { user: "Rider Two", event: "Curfew", amount: 600, score: 0.81, status: "FLAGGED" },
  { user: "Rider Three", event: "Rain", amount: 320, score: 0.15, status: "PAID" },
  { user: "Rider Four", event: "AQI", amount: 240, score: 0.92, status: "BLOCKED" },
];

const s = {
  container: {
    animation: "fadeInUp 0.5s ease-out both",
  },
  card: {
    background: "rgba(12, 17, 28, 0.7)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "24px",
  },
  cardTitle: {
    fontSize: "15px",
    fontWeight: 700,
    color: "#e2e8f4",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 4px",
  },
  th: {
    textAlign: "left",
    fontSize: "11px",
    fontWeight: 600,
    color: "#5a6478",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    padding: "10px 14px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  td: (i) => ({
    padding: "14px",
    fontSize: "13px",
    color: "#c0cbdd",
    background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
    borderTop: "1px solid rgba(255,255,255,0.03)",
  }),
  tdFirst: (i) => ({
    padding: "14px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#e2e8f4",
    background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
    borderTop: "1px solid rgba(255,255,255,0.03)",
    borderRadius: "8px 0 0 8px",
  }),
  tdLast: (i) => ({
    padding: "14px",
    fontSize: "13px",
    color: "#c0cbdd",
    background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
    borderTop: "1px solid rgba(255,255,255,0.03)",
    borderRadius: "0 8px 8px 0",
  }),
  badge: (color) => ({
    display: "inline-flex",
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: 700,
    background: `${color}15`,
    color: color,
    border: `1px solid ${color}25`,
  }),
  scoreBadge: (score) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: 700,
    background: score > 0.7 ? "rgba(248,113,113,0.12)" : "rgba(52,211,153,0.12)",
    color: score > 0.7 ? "#f87171" : "#34d399",
    border: `1px solid ${score > 0.7 ? "rgba(248,113,113,0.2)" : "rgba(52,211,153,0.2)"}`,
  }),
  scoreBar: (score) => ({
    width: "80px",
    height: "4px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "2px",
    overflow: "hidden",
    display: "inline-block",
    verticalAlign: "middle",
    marginLeft: "8px",
  }),
  scoreFill: (score) => ({
    height: "100%",
    width: `${score * 100}%`,
    background: score > 0.7 ? "#f87171" : "#34d399",
    borderRadius: "2px",
  }),
  note: {
    marginTop: "20px",
    padding: "14px",
    background: "rgba(248,113,113,0.06)",
    borderRadius: "10px",
    border: "1px solid rgba(248,113,113,0.12)",
    fontSize: "13px",
    color: "#f87171",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
};

function FraudPanelScreen() {
  const getStatusColor = (status) => {
    if (status === "PAID") return "#34d399";
    if (status === "FLAGGED") return "#fbbf24";
    return "#f87171";
  };

  return (
    <div style={s.container}>
      <div style={s.card}>
        <div style={s.cardTitle}>Claims + Fraud Panel</div>

        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>User</th>
              <th style={s.th}>Event</th>
              <th style={s.th}>Amount</th>
              <th style={s.th}>Fraud Score</th>
              <th style={s.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={`${row.user}-${row.event}`}>
                <td style={s.tdFirst(i)}>{row.user}</td>
                <td style={s.td(i)}>{row.event}</td>
                <td style={s.td(i)}>₹{row.amount}</td>
                <td style={s.td(i)}>
                  <span style={s.scoreBadge(row.score)}>{row.score}</span>
                  <span style={s.scoreBar(row.score)}>
                    <span style={s.scoreFill(row.score)} />
                  </span>
                </td>
                <td style={s.tdLast(i)}>
                  <span style={s.badge(getStatusColor(row.status))}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={s.note}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Fraud Score &gt; 0.7 → Automatically FLAGGED for review
        </div>
      </div>
    </div>
  );
}

export default FraudPanelScreen;

const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  row: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0f5", fontSize: "14px" },
  label: { color: "#5a5a72" },
  value: { fontWeight: 600, color: "#1a1a2e" },
  badge: { display: "inline-block", padding: "4px 12px", fontSize: "12px", fontWeight: 600, background: "#eef0fd", color: "#4361ee", border: "1px solid #dde1fa", marginBottom: "8px" },
  note: { fontSize: "13px", color: "#5a5a72", lineHeight: 1.7, marginTop: "8px" },
};

function PolicyScreen({ selectedPlan }) {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>My Policy</div>
      <div style={s.grid}>
        <div style={s.card}>
          <div style={s.cardTitle}>Policy Details</div>
          <div style={s.row}><span style={s.label}>Plan</span><span style={s.value}>₹{selectedPlan.premium}/week</span></div>
          <div style={s.row}><span style={s.label}>Cap Hourly</span><span style={s.value}>₹{selectedPlan.capHourly}</span></div>
          <div style={s.row}><span style={s.label}>Weekly Limit</span><span style={s.value}>₹{selectedPlan.weeklyLimit.toLocaleString()}</span></div>
          <div style={s.row}><span style={s.label}>Valid From</span><span style={s.value}>Mar 18</span></div>
          <div style={{ ...s.row, borderBottom: "none" }}><span style={s.label}>Valid Till</span><span style={s.value}>Mar 25</span></div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Trigger Conditions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={s.badge}>🌧 Rain &gt; 20mm/hr</span>
            <span style={s.badge}>💨 AQI &gt; 300</span>
            <span style={s.badge}>🚫 Curfew active</span>
            <span style={s.badge}>⚠️ Platform outage</span>
          </div>
          <div style={s.note}>
            Claim is auto-created when a disruption event remains active for at least 1 hour. Fraud scoring runs before payout release.
          </div>
        </div>
      </div>
    </div>
  );
}

export default PolicyScreen;

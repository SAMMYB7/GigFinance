const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" },
  liveDot: { width: "8px", height: "8px", background: "#16a34a", display: "inline-block" },
  row: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "#fafafa", marginBottom: "6px", fontSize: "13px", color: "#5a5a72" },
  val: (color) => ({ fontWeight: 600, color: color || "#1a1a2e" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "red" ? "#fef2f2" : color === "green" ? "#f0fdf4" : "#fff7ed", color: color === "red" ? "#dc2626" : color === "green" ? "#16a34a" : "#ea580c", border: `1px solid ${color === "red" ? "#fecaca" : color === "green" ? "#dcfce7" : "#fed7aa"}`, marginLeft: "8px" }),
  logEntry: { display: "flex", alignItems: "center", gap: "12px", padding: "14px", background: "#fafafa", marginBottom: "6px" },
  logDot: (color) => ({ width: "10px", height: "10px", background: color, flexShrink: 0 }),
  logText: { flex: 1, fontSize: "13px", color: "#5a5a72" },
};

function EventMonitorScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Live Events</div>
      <div style={s.grid}>
        <div style={s.card}>
          <div style={s.cardTitle}><span style={s.liveDot} /> Live Data Panel</div>
          <div style={s.row}><span>🏙️ City</span><span style={s.val()}>Bangalore</span></div>
          <div style={s.row}><span>🌧️ Rainfall</span><span><span style={s.val("#dc2626")}>120mm</span><span style={s.badge("red")}>TRIGGERED</span></span></div>
          <div style={s.row}><span>💨 AQI</span><span><span style={s.val()}>180</span><span style={s.badge("green")}>Normal</span></span></div>
          <div style={s.row}><span>🚫 Curfew</span><span><span style={s.val("#16a34a")}>OFF</span><span style={s.badge("green")}>Clear</span></span></div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Event Log</div>
          <div style={s.logEntry}><div style={s.logDot("#dc2626")} /><div style={s.logText}><strong>RAIN</strong> — 4 PM to 8 PM</div><span style={s.badge("red")}>ACTIVE</span></div>
          <div style={s.logEntry}><div style={s.logDot("#ea580c")} /><div style={s.logText}><strong>CURFEW</strong> — 9 PM to 5 AM</div><span style={s.badge("orange")}>UPCOMING</span></div>
          <div style={s.logEntry}><div style={s.logDot("#16a34a")} /><div style={s.logText}><strong>AQI</strong> — Level 180, no action</div><span style={s.badge("green")}>CLEAR</span></div>
        </div>
      </div>
    </div>
  );
}

export default EventMonitorScreen;

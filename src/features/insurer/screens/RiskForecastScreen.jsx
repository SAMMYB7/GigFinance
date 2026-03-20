const s = {
  title: { fontSize: "22px", fontWeight: 700, color: "#1a1a2e", marginBottom: "24px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
  card: { background: "#fff", border: "1px solid #e5e5ea", padding: "24px" },
  cardTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "16px" },
  row: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0f5", fontSize: "13px" },
  label: { color: "#5a5a72" },
  value: (color) => ({ fontWeight: 600, color: color || "#1a1a2e" }),
  badge: (color) => ({ display: "inline-block", padding: "2px 8px", fontSize: "10px", fontWeight: 700, background: color === "green" ? "#f0fdf4" : color === "red" ? "#fef2f2" : "#fff7ed", color: color === "green" ? "#16a34a" : color === "red" ? "#dc2626" : "#ea580c", border: `1px solid ${color === "green" ? "#dcfce7" : color === "red" ? "#fecaca" : "#fed7aa"}`, marginLeft: "8px" }),
  chartArea: { display: "flex", alignItems: "flex-end", gap: "4px", height: "160px", marginTop: "8px" },
  bar: (h, color) => ({ flex: 1, height: `${h}%`, background: color }),
  barLabel: { fontSize: "10px", color: "#9898a9", textAlign: "center", marginTop: "4px" },
  alertBox: { background: "#fff7ed", border: "1px solid #fed7aa", padding: "16px", marginTop: "16px", fontSize: "13px", color: "#ea580c" },
};

const WEEKLY = [
  { day: "Mon", rain: 30, aqi: 10, curfew: 5 },
  { day: "Tue", rain: 45, aqi: 15, curfew: 0 },
  { day: "Wed", rain: 60, aqi: 20, curfew: 10 },
  { day: "Thu", rain: 80, aqi: 25, curfew: 15 },
  { day: "Fri", rain: 55, aqi: 18, curfew: 5 },
  { day: "Sat", rain: 40, aqi: 12, curfew: 0 },
  { day: "Sun", rain: 35, aqi: 8, curfew: 0 },
];

function RiskForecastScreen() {
  return (
    <div style={{ animation: "fadeIn 0.3s ease-out" }}>
      <div style={s.title}>Risk Forecast</div>

      <div style={s.grid}>
        {/* Current conditions */}
        <div style={s.card}>
          <div style={s.cardTitle}>Current Conditions — Hyderabad</div>
          <div style={s.row}><span style={s.label}>Rainfall</span><span><span style={s.value("#dc2626")}>73mm/hr</span><span style={s.badge("red")}>HIGH</span></span></div>
          <div style={s.row}><span style={s.label}>AQI</span><span><span style={s.value()}>180</span><span style={s.badge("green")}>NORMAL</span></span></div>
          <div style={s.row}><span style={s.label}>Curfew</span><span><span style={s.value("#16a34a")}>OFF</span><span style={s.badge("green")}>CLEAR</span></span></div>
          <div style={{ ...s.row, borderBottom: "none" }}><span style={s.label}>Active Triggers</span><span style={s.value("#dc2626")}>1</span></div>
        </div>

        {/* Forecast */}
        <div style={s.card}>
          <div style={s.cardTitle}>7-Day Expected Payout Trend</div>
          <div style={{ display: "flex", gap: "12px", marginBottom: "8px", fontSize: "11px", color: "#9898a9" }}>
            <span>■ Rain</span>
            <span style={{ color: "#ea580c" }}>■ AQI</span>
            <span style={{ color: "#9898a9" }}>■ Curfew</span>
          </div>
          <div style={s.chartArea}>
            {WEEKLY.map((w, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%", gap: "2px" }}>
                <div style={s.bar(w.curfew, "#d1d1d6")} />
                <div style={s.bar(w.aqi, "#ea580c")} />
                <div style={s.bar(w.rain, "#4361ee")} />
                <div style={s.barLabel}>{w.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next week */}
      <div style={s.card}>
        <div style={s.cardTitle}>Next Week Forecast</div>
        <div style={s.row}><span style={s.label}>Expected Claims Volume</span><span style={s.value("#ea580c")}>32–45 claims</span></div>
        <div style={s.row}><span style={s.label}>Projected Payout</span><span style={s.value("#dc2626")}>₹38,000–₹54,000</span></div>
        <div style={s.row}><span style={s.label}>Weather Outlook</span><span style={s.value()}>Continued heavy rain (IMD)</span></div>
        <div style={{ ...s.row, borderBottom: "none" }}><span style={s.label}>Risk Level</span><span style={s.value("#dc2626")}>ELEVATED</span></div>
      </div>

      <div style={s.alertBox}>
        ⚠ Advisory: Heavy rainfall expected to continue through next week. Consider adjusting premium pricing for high-risk zones (Kondapur, Madhapur).
      </div>
    </div>
  );
}

export default RiskForecastScreen;

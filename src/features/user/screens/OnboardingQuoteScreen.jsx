const s = {
  container: {
    display: "grid",
    gridTemplateColumns: "1.25fr 1fr",
    gap: "20px",
    animation: "fadeInUp 0.5s ease-out both",
  },
  card: (delay = 0) => ({
    background: "rgba(12, 17, 28, 0.7)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "24px",
    animation: `fadeInUp 0.5s ease-out ${delay}ms both`,
  }),
  cardTitle: {
    fontSize: "17px",
    fontWeight: 700,
    color: "#e2e8f4",
    marginBottom: "4px",
  },
  cardSub: {
    fontSize: "13px",
    color: "#5a6478",
    marginBottom: "20px",
    lineHeight: 1.5,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  label: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#8892a6",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "4px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    background: "rgba(10, 14, 24, 0.8)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    fontSize: "14px",
    fontFamily: "inherit",
    color: "#e2e8f4",
    outline: "none",
    transition: "all 0.25s ease",
    caretColor: "#6387ff",
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    background: "rgba(10, 14, 24, 0.8)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    fontSize: "14px",
    fontFamily: "inherit",
    color: "#e2e8f4",
    outline: "none",
    cursor: "pointer",
    appearance: "none",
    WebkitAppearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7a94' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 14px center",
  },
  btn: {
    padding: "12px 24px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "inherit",
    cursor: "pointer",
    border: "none",
    background: "linear-gradient(135deg, #6387ff, #7c6bf8)",
    color: "#fff",
    boxShadow: "0 2px 12px rgba(99,135,255,0.2)",
    transition: "all 0.25s ease",
    marginTop: "4px",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginTop: "20px",
  },
  infoBox: {
    padding: "14px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.05)",
  },
  infoLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: "#5a6478",
    marginBottom: "4px",
  },
  infoValue: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#e2e8f4",
  },
  /* Right panel */
  sectionTitle: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#6b7a94",
    marginBottom: "4px",
  },
  bigValue: {
    fontSize: "32px",
    fontWeight: 800,
    color: "#e8edf6",
    letterSpacing: "-1px",
  },
  planValue: {
    fontSize: "20px",
    fontWeight: 700,
    color: "#7c9dff",
    marginBottom: "4px",
  },
  detailText: {
    fontSize: "14px",
    color: "#8892a6",
    lineHeight: 1.6,
  },
  reasonBox: {
    marginTop: "16px",
    padding: "16px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.05)",
  },
  reasonTitle: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#6b7a94",
    marginBottom: "8px",
  },
  reasonText: {
    fontSize: "13px",
    color: "#8892a6",
    lineHeight: 1.7,
  },
};

function OnboardingQuoteScreen({ form, setForm, weeklyRisk, recommendedPlan, onGetProtected }) {
  return (
    <div style={s.container}>
      {/* Left: Onboarding Form */}
      <div style={s.card(0)}>
        <div style={s.cardTitle}>Onboarding + Quote</div>
        <div style={s.cardSub}>
          Build a rider profile to generate disruption-based pricing in real time.
        </div>

        <div style={s.fieldGroup}>
          <div>
            <div style={s.label}>City</div>
            <input
              style={s.input}
              value={form.city}
              onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
              placeholder="City"
              onFocus={(e) => { e.target.style.borderColor = "rgba(99,135,255,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,135,255,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div>
            <div style={s.label}>Daily Earnings (₹)</div>
            <input
              style={s.input}
              type="number"
              value={form.dailyEarnings}
              onChange={(e) => setForm((prev) => ({ ...prev, dailyEarnings: Number(e.target.value) }))}
              placeholder="Daily Earnings"
              onFocus={(e) => { e.target.style.borderColor = "rgba(99,135,255,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,135,255,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div>
            <div style={s.label}>Working Hours / Day</div>
            <input
              style={s.input}
              type="number"
              value={form.workingHours}
              onChange={(e) => setForm((prev) => ({ ...prev, workingHours: Number(e.target.value) }))}
              placeholder="Working Hours"
              onFocus={(e) => { e.target.style.borderColor = "rgba(99,135,255,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,135,255,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div>
            <div style={s.label}>Working Days / Week</div>
            <input
              style={s.input}
              type="number"
              value={form.workingDays}
              onChange={(e) => setForm((prev) => ({ ...prev, workingDays: Number(e.target.value) }))}
              placeholder="Working Days / Week"
              onFocus={(e) => { e.target.style.borderColor = "rgba(99,135,255,0.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,135,255,0.1)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div>
            <div style={s.label}>Platform</div>
            <select
              style={s.select}
              value={form.platform}
              onChange={(e) => setForm((prev) => ({ ...prev, platform: e.target.value }))}
            >
              <option value="Swiggy">Swiggy</option>
              <option value="Zomato">Zomato</option>
            </select>
          </div>
          <button
            style={s.btn}
            onClick={onGetProtected}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 4px 20px rgba(99,135,255,0.35)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 2px 12px rgba(99,135,255,0.2)"; }}
          >
            Get Protected →
          </button>
        </div>

        <div style={s.infoGrid}>
          <div style={s.infoBox}>
            <div style={s.infoLabel}>Base Hourly Income</div>
            <div style={s.infoValue}>
              ₹{Math.round(form.dailyEarnings / Math.max(form.workingHours, 1))}
            </div>
          </div>
          <div style={s.infoBox}>
            <div style={s.infoLabel}>Risk Tier</div>
            <div style={{ ...s.infoValue, color: weeklyRisk > 1200 ? "#f87171" : weeklyRisk > 900 ? "#fbbf24" : "#34d399" }}>
              {weeklyRisk > 1200 ? "High" : weeklyRisk > 900 ? "Elevated" : "Balanced"}
            </div>
          </div>
          <div style={s.infoBox}>
            <div style={s.infoLabel}>Platform</div>
            <div style={s.infoValue}>{form.platform}</div>
          </div>
        </div>
      </div>

      {/* Right: AI Output */}
      <div style={s.card(200)}>
        <div style={s.cardTitle}>Live AI Output</div>
        <div style={s.cardSub}>
          Pricing engine result mapped to risk profile and disruption intensity.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div>
            <div style={s.sectionTitle}>Estimated Weekly Risk</div>
            <div style={s.bigValue}>₹{weeklyRisk.toLocaleString()}</div>
          </div>
          <div>
            <div style={s.sectionTitle}>Recommended Plan</div>
            <div style={s.planValue}>₹{recommendedPlan.premium}/week</div>
          </div>
          <div>
            <div style={s.sectionTitle}>Coverage</div>
            <div style={s.detailText}>
              ₹{recommendedPlan.capHourly}/hour up to ₹{recommendedPlan.weeklyLimit}/week
            </div>
          </div>

          <div style={s.reasonBox}>
            <div style={s.reasonTitle}>Model Reasoning Summary</div>
            <div style={s.reasonText}>
              Current city disruption trend and weekly working profile indicate
              moderate-to-high payout probability. The AI pricing engine factors in
              historical rainfall patterns, platform demand fluctuations, and rider
              density to determine optimal coverage.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnboardingQuoteScreen;

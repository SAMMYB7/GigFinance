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
    fontSize: "17px",
    fontWeight: 700,
    color: "#e2e8f4",
    marginBottom: "4px",
  },
  cardSub: {
    fontSize: "13px",
    color: "#5a6478",
    marginBottom: "24px",
    lineHeight: 1.5,
  },
  /* Steps */
  stepsRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  step: (active, completed) => ({
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: 600,
    background: completed
      ? "rgba(52,211,153,0.1)"
      : active
        ? "rgba(99,135,255,0.12)"
        : "rgba(255,255,255,0.03)",
    color: completed
      ? "#34d399"
      : active
        ? "#6387ff"
        : "#5a6478",
    border: `1px solid ${
      completed
        ? "rgba(52,211,153,0.2)"
        : active
          ? "rgba(99,135,255,0.2)"
          : "rgba(255,255,255,0.05)"
    }`,
    transition: "all 0.3s ease",
  }),
  /* Plan box */
  planBox: {
    padding: "20px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.06)",
    marginBottom: "24px",
  },
  planLabel: {
    fontSize: "12px",
    fontWeight: 500,
    color: "#5a6478",
    marginBottom: "6px",
  },
  planName: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#e8edf6",
    marginBottom: "4px",
  },
  planDetail: {
    fontSize: "13px",
    color: "#6b7a94",
  },
  /* Select dropdown */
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
    marginBottom: "12px",
  },
  btnsCol: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  btnOutline: {
    padding: "12px 20px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: 600,
    fontFamily: "inherit",
    cursor: "pointer",
    transition: "all 0.25s ease",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "transparent",
    color: "#8892a6",
  },
  btnPrimary: {
    padding: "12px 20px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 700,
    fontFamily: "inherit",
    cursor: "pointer",
    transition: "all 0.25s ease",
    border: "none",
    background: "linear-gradient(135deg, #6387ff, #7c6bf8)",
    color: "#fff",
    boxShadow: "0 2px 12px rgba(99,135,255,0.2)",
  },
  /* Success box */
  successBox: {
    marginTop: "24px",
    padding: "20px",
    background: "rgba(52,211,153,0.06)",
    borderRadius: "12px",
    border: "1px solid rgba(52,211,153,0.15)",
    animation: "fadeInUp 0.4s ease-out both",
  },
  successTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#34d399",
    marginBottom: "6px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  successText: {
    fontSize: "14px",
    color: "#6ee7b7",
    marginBottom: "4px",
  },
  successSub: {
    fontSize: "12px",
    color: "#5a9e81",
  },
};

const STEP_LABELS = ["Select Plan", "Confirm", "Mock Payment", "Success"];

function BuyPolicyScreen({ plans, selectedPlan, setSelectedPlan, paymentStep, setPaymentStep }) {
  return (
    <div style={s.container}>
      <div style={s.card}>
        <div style={s.cardTitle}>Payment / Buy Policy</div>
        <div style={s.cardSub}>
          Complete plan confirmation and mock payment to activate your weekly protection.
        </div>

        {/* Steps */}
        <div style={s.stepsRow}>
          {STEP_LABELS.map((label, i) => (
            <div key={label} style={s.step(i === paymentStep, i < paymentStep)}>
              {i < paymentStep ? "✓" : `${i + 1}.`} {label}
            </div>
          ))}
        </div>

        {/* Selected Plan */}
        <div style={s.planBox}>
          <div style={s.planLabel}>Selected Plan</div>
          <div style={s.planName}>{selectedPlan.name} — ₹{selectedPlan.premium}/week</div>
          <div style={s.planDetail}>
            Coverage: ₹{selectedPlan.capHourly}/hour up to ₹{selectedPlan.weeklyLimit.toLocaleString()}/week
          </div>
        </div>

        {/* Actions */}
        <select
          style={s.select}
          value={selectedPlan.name}
          onChange={(e) => {
            const found = plans.find((p) => p.name === e.target.value);
            if (found) setSelectedPlan(found);
          }}
        >
          {plans.map((plan) => (
            <option key={plan.name} value={plan.name}>
              {plan.name} — ₹{plan.premium}/week
            </option>
          ))}
        </select>

        <div style={s.btnsCol}>
          <button
            style={s.btnOutline}
            onClick={() => setPaymentStep(1)}
            onMouseEnter={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "#e2e8f4"; }}
            onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.color = "#8892a6"; }}
          >
            Confirm Selection
          </button>
          <button
            style={s.btnOutline}
            onClick={() => setPaymentStep(2)}
            onMouseEnter={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "#e2e8f4"; }}
            onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.color = "#8892a6"; }}
          >
            Run Mock Payment
          </button>
          <button
            style={s.btnPrimary}
            onClick={() => setPaymentStep(3)}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 4px 20px rgba(99,135,255,0.35)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 2px 12px rgba(99,135,255,0.2)"; }}
          >
            Activate Policy →
          </button>
        </div>

        {/* Success */}
        {paymentStep === 3 && (
          <div style={s.successBox}>
            <div style={s.successTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Policy Activated Successfully
            </div>
            <div style={s.successText}>Coverage valid till Mar 25</div>
            <div style={s.successSub}>Transaction ID: GF-MOCK-2026-0318</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BuyPolicyScreen;

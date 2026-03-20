import { useState } from "react";

const ROLES = [
  { key: "user", label: "WORKER", icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
  { key: "admin", label: "ADMIN", icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  )},
  { key: "insurer", label: "INSURER", icon: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="0"/>
      <path d="M8 12h8M8 8h8M8 16h4"/>
    </svg>
  )},
];

const DEMO = {
  user:    { email: "rider@gigfinance.app", password: "rider123" },
  admin:   { email: "admin@gigfinance.io", password: "admin123" },
  insurer: { email: "insurer@gigfinance.io", password: "insurer123" },
};

const ROLE_LABELS = { user: "Worker", admin: "Admin", insurer: "Insurer" };

const s = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f0f0f5",
    padding: "24px",
  },
  card: {
    width: "100%",
    maxWidth: "480px",
    background: "#fff",
    border: "1px solid #e5e5ea",
    padding: "40px",
    animation: "fadeIn 0.3s ease-out",
  },
  logoRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    marginBottom: "6px",
  },
  brand: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#1a1a2e",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#9898a9",
    textAlign: "center",
    marginBottom: "32px",
  },
  sectionLabel: {
    fontSize: "11px",
    fontWeight: 700,
    color: "#9898a9",
    letterSpacing: "1px",
    textTransform: "uppercase",
    marginBottom: "12px",
  },
  roleRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "28px",
  },
  roleBtn: (active) => ({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    padding: "16px 8px",
    border: active ? "2px solid #4361ee" : "1px solid #e5e5ea",
    background: active ? "#f5f7ff" : "#fff",
    cursor: "pointer",
    transition: "all 0.15s ease",
    color: active ? "#4361ee" : "#9898a9",
    fontFamily: "inherit",
  }),
  roleLabel: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.5px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    background: "#fff",
    border: "1px solid #e5e5ea",
    fontSize: "14px",
    fontFamily: "inherit",
    color: "#1a1a2e",
    outline: "none",
    transition: "border-color 0.15s ease",
  },
  inputWrap: {
    position: "relative",
  },
  eyeBtn: {
    position: "absolute",
    right: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    color: "#9898a9",
    cursor: "pointer",
    padding: "4px",
    lineHeight: 0,
  },
  error: {
    padding: "12px 16px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#dc2626",
    fontSize: "13px",
    marginBottom: "12px",
  },
  submitBtn: {
    width: "100%",
    padding: "14px 0",
    border: "none",
    background: "#4361ee",
    color: "#fff",
    fontSize: "15px",
    fontWeight: 700,
    fontFamily: "inherit",
    cursor: "pointer",
    transition: "background 0.15s ease",
    letterSpacing: "0.2px",
  },
  backLink: {
    display: "block",
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13px",
    color: "#4361ee",
    textDecoration: "none",
    cursor: "pointer",
    fontWeight: 500,
  },
  demoRow: {
    marginTop: "16px",
    padding: "10px 14px",
    background: "#f8f8fa",
    border: "1px solid #e5e5ea",
    fontSize: "12px",
    color: "#5a5a72",
    cursor: "pointer",
    textAlign: "center",
    transition: "background 0.15s ease",
  },
};

function AuthPanel({ selectedRole, setSelectedRole, form, setForm, authError, onSubmit, onBackToHome }) {
  const [showPw, setShowPw] = useState(false);

  const handleKeyDown = (e) => { if (e.key === "Enter") onSubmit(); };

  const fillDemo = () => {
    const d = DEMO[selectedRole];
    setForm({ email: d.email, password: d.password });
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logoRow}>
          <div style={{ color: "#4361ee" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 2L3 7v5c0 7.18 3.84 11.5 9 13 5.16-1.5 9-5.82 9-13V7l-9-5z"/>
            </svg>
          </div>
          <span style={s.brand}>GigFinance</span>
        </div>
        <p style={s.subtitle}>Sign in to your dashboard</p>

        <div style={s.sectionLabel}>1. Select Your Role</div>
        <div style={s.roleRow}>
          {ROLES.map((r) => (
            <button
              key={r.key}
              style={s.roleBtn(selectedRole === r.key)}
              onClick={() => setSelectedRole(r.key)}
            >
              {r.icon}
              <span style={s.roleLabel}>{r.label}</span>
            </button>
          ))}
        </div>

        <div style={s.sectionLabel}>2. Enter Credentials</div>
        <div style={s.fieldGroup}>
          <input
            style={s.input}
            placeholder="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            onFocus={(e) => { e.target.style.borderColor = "#4361ee"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e5e5ea"; }}
            onKeyDown={handleKeyDown}
          />
          <div style={s.inputWrap}>
            <input
              style={s.input}
              placeholder="Password"
              type={showPw ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              onFocus={(e) => { e.target.style.borderColor = "#4361ee"; }}
              onBlur={(e) => { e.target.style.borderColor = "#e5e5ea"; }}
              onKeyDown={handleKeyDown}
            />
            <button style={s.eyeBtn} onClick={() => setShowPw(!showPw)} type="button" tabIndex={-1}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {showPw ? (
                  <>
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </>
                ) : (
                  <>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {authError && <div style={s.error}>{authError}</div>}

        <button
          style={s.submitBtn}
          onClick={onSubmit}
          onMouseEnter={(e) => { e.target.style.background = "#3651d4"; }}
          onMouseLeave={(e) => { e.target.style.background = "#4361ee"; }}
        >
          Sign In as {ROLE_LABELS[selectedRole]} →
        </button>

        <div
          style={s.demoRow}
          onClick={fillDemo}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#f0f0f5"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#f8f8fa"; }}
        >
          Click to auto-fill demo credentials for <strong>{ROLE_LABELS[selectedRole]}</strong>
        </div>

        {onBackToHome && (
          <span style={s.backLink} onClick={onBackToHome}>← Back to Homepage</span>
        )}
      </div>
    </div>
  );
}

export default AuthPanel;

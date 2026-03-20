const s = {
  page: { minHeight: "100vh", background: "#f0f0f5", fontFamily: "inherit" },
  // --- NAV ---
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 48px", background: "#fff", borderBottom: "1px solid #e5e5ea" },
  navLeft: { display: "flex", alignItems: "center", gap: "10px" },
  navBrand: { fontSize: "16px", fontWeight: 700, color: "#1a1a2e" },
  loginBtn: { padding: "8px 20px", background: "#4361ee", color: "#fff", border: "none", fontSize: "13px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer", transition: "background 0.15s ease" },

  // --- HERO ---
  hero: { textAlign: "center", padding: "64px 24px 48px" },
  heroTitle: { fontSize: "36px", fontWeight: 800, color: "#1a1a2e", lineHeight: 1.2, marginBottom: "16px", letterSpacing: "-0.5px" },
  heroSub: { fontSize: "16px", color: "#5a5a72", maxWidth: "560px", margin: "0 auto 32px", lineHeight: 1.6 },
  heroBtns: { display: "flex", gap: "12px", justifyContent: "center", marginBottom: "16px" },
  heroBtn: (primary) => ({ padding: "12px 28px", fontSize: "14px", fontWeight: 600, fontFamily: "inherit", border: primary ? "none" : "1px solid #e5e5ea", background: primary ? "#4361ee" : "#fff", color: primary ? "#fff" : "#5a5a72", cursor: "pointer", transition: "all 0.15s ease" }),

  // --- STATS ---
  statsRow: { display: "flex", justifyContent: "center", gap: "48px", padding: "24px 0 48px" },
  stat: { textAlign: "center" },
  statVal: { fontSize: "28px", fontWeight: 700, color: "#1a1a2e" },
  statLabel: { fontSize: "12px", color: "#9898a9", marginTop: "4px" },

  // --- SECTION ---
  section: { maxWidth: "960px", margin: "0 auto", padding: "0 24px 48px" },
  secTitle: { fontSize: "24px", fontWeight: 700, color: "#1a1a2e", textAlign: "center", marginBottom: "8px" },
  secSub: { fontSize: "14px", color: "#9898a9", textAlign: "center", marginBottom: "32px" },

  // --- HOW IT WORKS ---
  howGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "48px" },
  howCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "28px 20px", textAlign: "center" },
  howIcon: { width: "48px", height: "48px", background: "#eef0fd", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: "#4361ee" },
  howTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "8px" },
  howText: { fontSize: "13px", color: "#5a5a72", lineHeight: 1.6 },

  // --- EVENTS ---
  eventsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "48px" },
  eventCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "20px", display: "flex", alignItems: "flex-start", gap: "12px" },
  eventIcon: { fontSize: "20px", flexShrink: 0, marginTop: "2px" },
  eventTitle: { fontSize: "14px", fontWeight: 600, color: "#1a1a2e", marginBottom: "2px" },
  eventText: { fontSize: "12px", color: "#9898a9" },

  // --- RAIN FLOW ---
  flowSection: { background: "#fff", border: "1px solid #e5e5ea", padding: "32px", maxWidth: "960px", margin: "0 auto 48px", textAlign: "center" },
  flowTitle: { fontSize: "18px", fontWeight: 700, color: "#1a1a2e", marginBottom: "8px" },
  flowSub: { fontSize: "13px", color: "#9898a9", marginBottom: "24px" },
  flowSteps: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" },
  flowStep: { padding: "16px", background: "#f8f8fa", border: "1px solid #e5e5ea" },
  flowTime: { fontSize: "13px", fontWeight: 600, color: "#4361ee", marginBottom: "4px" },
  flowDesc: { fontSize: "12px", color: "#5a5a72", lineHeight: 1.5 },

  // --- ROLES ---
  rolesGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginBottom: "48px" },
  roleCard: { background: "#fff", border: "1px solid #e5e5ea", padding: "28px 20px", textAlign: "center" },
  roleTitle: { fontSize: "15px", fontWeight: 700, color: "#1a1a2e", marginBottom: "4px" },
  roleText: { fontSize: "12px", color: "#9898a9", marginBottom: "16px", lineHeight: 1.5 },
  roleBtn: { padding: "10px 24px", background: "#4361ee", color: "#fff", border: "none", fontSize: "13px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" },

  // --- FOOTER ---
  footer: { textAlign: "center", padding: "32px 24px", borderTop: "1px solid #e5e5ea", background: "#fff" },
  footText: { fontSize: "12px", color: "#9898a9" },
};

const STATS = [
  { val: "5M+", label: "Riders" },
  { val: "₹1,800Cr", label: "Gig Economy Revenue" },
  { val: "6", label: "Trigger Events" },
  { val: "48+", label: "Hours SLA Payout" },
];

const HOW_STEPS = [
  { icon: "⚡", title: "Enroll in 2 Minutes", text: "Choose your city, set daily earnings, pick your plan. No paperwork. No approvals." },
  { icon: "📡", title: "We Monitor 24/7", text: "Weather, AQI, and curfew data is tracked in real-time. Claims are auto-created during events." },
  { icon: "💰", title: "Get Paid Automatically", text: "When disruption is confirmed, your payout is processed — no forms, no waiting. Fraud scoring ensures trust." },
];

const EVENTS = [
  { emoji: "🌧️", title: "Heavy Rain", text: "Rainfall > 20mm/hr triggers auto-payout", active: true },
  { emoji: "📊", title: "Extreme AQI", text: "AQI > 300 triggers auto-payout", active: false },
  { emoji: "💨", title: "Severe Wind", text: "Wind speed > 60km/h triggers coverage", active: false },
  { emoji: "⚡", title: "Prolonged Flood", text: "Waterlogging alerts from city systems", active: true },
  { emoji: "🚫", title: "State Alert", text: "Curfew/Bandh active in your delivery zone", active: false },
  { emoji: "🔧", title: "Strike / Curfew", text: "Platform outages covered under your plan", active: false },
];

const FLOW_STEPS = [
  { time: "4:15 PM", desc: "IMD rainfall data crosses 73mm/hr threshold. Kondapur zone activated." },
  { time: "4:16 PM", desc: "System auto-creates claims for 48 active workers in the zone." },
  { time: "4:17 PM", desc: "Fraud scoring runs. 46 claims pass (score < 0.7). 2 flagged for review." },
  { time: "Last Step", desc: "₹21,600 total payout processed. Workers see ₹480/hr credited to UPI." },
];

const ROLES = [
  { title: "Delivery Worker", text: "Track your coverage, view claims, and receive instant payouts during disruptions.", btnLabel: "Worker Login →", role: "user" },
  { title: "Platform Admin", text: "Monitor live disruptions, manage claim queues, and track worker coverage analytics.", btnLabel: "Admin Login →", role: "admin" },
  { title: "Insurer / Risk Manager", text: "Analyze zone-level risk, review premium vs claims ratios, and forecast payouts.", btnLabel: "Insurer Login →", role: "insurer" },
];

function LandingPage({ onLogin }) {
  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navLeft}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="1.5">
            <path d="M12 2L3 7v5c0 7.18 3.84 11.5 9 13 5.16-1.5 9-5.82 9-13V7l-9-5z"/>
          </svg>
          <span style={s.navBrand}>GigFinance</span>
        </div>
        <button
          style={s.loginBtn}
          onClick={() => onLogin()}
          onMouseEnter={(e) => { e.target.style.background = "#3651d4"; }}
          onMouseLeave={(e) => { e.target.style.background = "#4361ee"; }}
        >
          Login
        </button>
      </nav>

      {/* HERO */}
      <div style={s.hero}>
        <h1 style={s.heroTitle}>Income Protection for India's Delivery Workers</h1>
        <p style={s.heroSub}>
          GigFinance pays you automatically when you can't work — during heavy rain, 
          poor air quality, curfews, or platform outages. No paperwork. No approvals.
        </p>
        <div style={s.heroBtns}>
          <button
            style={s.heroBtn(true)}
            onClick={() => onLogin("user")}
            onMouseEnter={(e) => { e.target.style.background = "#3651d4"; }}
            onMouseLeave={(e) => { e.target.style.background = "#4361ee"; }}
          >
            Worker Login
          </button>
          <button
            style={s.heroBtn(false)}
            onClick={() => onLogin()}
            onMouseEnter={(e) => { e.target.style.background = "#f8f8fa"; }}
            onMouseLeave={(e) => { e.target.style.background = "#fff"; }}
          >
            Admin / Insurer Login
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={s.statsRow}>
        {STATS.map((st) => (
          <div key={st.label} style={s.stat}>
            <div style={s.statVal}>{st.val}</div>
            <div style={s.statLabel}>{st.label}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <div style={s.section}>
        <div style={s.secTitle}>How GigFinance Works</div>
        <div style={s.secSub}>Parametric insurance for gig workers — automated, transparent, and fast</div>
        <div style={s.howGrid}>
          {HOW_STEPS.map((h) => (
            <div key={h.title} style={s.howCard}>
              <div style={s.howIcon}><span style={{ fontSize: "22px" }}>{h.icon}</span></div>
              <div style={s.howTitle}>{h.title}</div>
              <div style={s.howText}>{h.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* EVENTS */}
      <div style={s.section}>
        <div style={s.secTitle}>6 Events That Trigger Automatic Payouts</div>
        <div style={s.secSub}>When any monitored disruption activates in your zone, a claim is auto-created</div>
        <div style={s.eventsGrid}>
          {EVENTS.map((ev) => (
            <div key={ev.title} style={s.eventCard}>
              <span style={s.eventIcon}>{ev.emoji}</span>
              <div>
                <div style={s.eventTitle}>{ev.title}</div>
                <div style={s.eventText}>{ev.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RAIN FLOW */}
      <div style={s.flowSection}>
        <div style={s.flowTitle}>What happens when it rains in Kondapur, Hyderabad?</div>
        <div style={s.flowSub}>Here's what our system does — in under 2 minutes</div>
        <div style={s.flowSteps}>
          {FLOW_STEPS.map((f, i) => (
            <div key={i} style={s.flowStep}>
              <div style={s.flowTime}>{f.time}</div>
              <div style={s.flowDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ROLES */}
      <div style={s.section}>
        <div style={s.secTitle}>Built for everyone in the ecosystem</div>
        <div style={s.secSub}></div>
        <div style={s.rolesGrid}>
          {ROLES.map((r) => (
            <div key={r.role} style={s.roleCard}>
              <div style={s.roleTitle}>{r.title}</div>
              <div style={s.roleText}>{r.text}</div>
              <button
                style={s.roleBtn}
                onClick={() => onLogin(r.role)}
                onMouseEnter={(e) => { e.target.style.background = "#3651d4"; }}
                onMouseLeave={(e) => { e.target.style.background = "#4361ee"; }}
              >
                {r.btnLabel}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={s.footer}>
        <div style={s.footText}>© 2026 GigFinance · Parametric Income Protection · Built for India's delivery workers</div>
      </footer>
    </div>
  );
}

export default LandingPage;

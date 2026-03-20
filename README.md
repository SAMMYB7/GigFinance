# ⚡ GigFinance — Parametric Income Protection for India's Delivery Workers

> Built on Guidewire principles. Parametric insurance that pays gig workers **automatically** when disruptions occur — no claims, no paperwork, no waiting.

---

## 🎯 What is GigFinance?

GigFinance is a **parametric micro-insurance** platform designed specifically for India's 5M+ delivery workers (Swiggy, Zomato, etc.). When a disruption event occurs — heavy rain, poor AQI, curfew, or platform outage — the system **auto-detects, auto-creates claims, runs fraud scoring, and pays out instantly** via UPI.

### Key Differentiators

- **Parametric triggers** — No manual claims. Events are monitored 24/7 using real-time data (IMD weather, AQI sensors, government alerts)
- **AI-powered pricing** — Premiums calculated based on city, zone, earnings, and historical risk
- **Fraud scoring** — Every claim is scored (0-1) before payout. Score > 0.7 = auto-flagged
- **Three-role ecosystem** — Worker, Platform Admin, Insurer/Risk Manager

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)               │
├──────────┬──────────────┬──────────────┬────────────────┤
│  Landing │   Worker     │    Admin     │    Insurer     │
│   Page   │   Console    │   Console    │    Console     │
│          │  (4 screens) │ (4 screens)  │  (4 screens)   │
└──────────┴──────────────┴──────────────┴────────────────┘
                          │
                    ┌─────┴─────┐
                    │  Mock API  │
                    │  (mockData)│
                    └───────────┘
```

---

## 🔄 Core Application Flow

```
                    ┌──────────────┐
                    │  Landing     │
                    │  Page        │
                    │  (Homepage)  │
                    └──────┬───────┘
                           │
                    ┌──────┴───────┐
                    │  Login Page  │
                    │  Role Select │
                    │  ┌─────────┐ │
                    │  │ WORKER  │ │
                    │  │ ADMIN   │ │
                    │  │ INSURER │ │
                    │  └─────────┘ │
                    └──────┬───────┘
                           │
             ┌─────────────┼─────────────┐
             │             │             │
        ┌────┴────┐  ┌─────┴────┐  ┌────┴─────┐
        │ Worker  │  │  Admin   │  │ Insurer  │
        │ Console │  │ Console  │  │ Console  │
        └─────────┘  └──────────┘  └──────────┘
```

---

## 👤 Role-Based Screens

### Worker (Delivery Worker) — 4 Screens

```
Worker Console
├── 📊 Dashboard
│   ├── Greeting banner (Good morning, Ravi 👋)
│   ├── Live alert banner (Heavy Rain — Kondapur Zone)
│   ├── Stat cards (Coverage, Earnings Protected, Premium)
│   └── Recent claims table
│
├── 🛡️ My Policy
│   ├── Plan details (₹/week, Cap Hourly, Weekly Limit)
│   ├── Validity dates
│   └── Trigger conditions (Rain, AQI, Curfew, Outage)
│
├── 📋 My Claims
│   ├── Summary stats (Total Claims, Total Paid, Status)
│   └── Claims table (Event, Zone, Hours, Amount, Status)
│
└── 🔔 Notifications
    └── Timestamped notification list (Claim processed, Alerts, Renewals)
```

### Admin (Platform Admin) — 4 Screens

```
Admin Console
├── 📊 Overview
│   ├── KPI cards (Active Policies, Live Disruptions, Payouts, Loss Ratio)
│   ├── Claims per day bar chart
│   └── Event type distribution (Rain, AQI, Curfew)
│
├── 📡 Live Events
│   ├── Live data panel (Rainfall, AQI, Curfew status per city)
│   └── Event log with status badges (ACTIVE, UPCOMING, CLEAR)
│
├── ⏱️ Queue (Claims + Fraud)
│   ├── Claims table with fraud scores
│   ├── Visual fraud score bars
│   └── Auto-flag rule (Score > 0.7 → FLAGGED)
│
└── 👥 Workers
    ├── Worker stats (Total, Active, Inactive)
    └── Worker registry table (Name, Platform, Zone, Claims, Earnings)
```

### Insurer (Risk Manager) — 4 Screens

```
Insurer Console
├── 📊 Overview
│   ├── Financial KPIs (Premiums Collected, Claims Paid, Loss Ratio, Net Surplus)
│   └── Premiums vs Claims comparison bars
│
├── 📍 Zone Analytics
│   └── Zone-wise breakdown table (Workers, Policies, Claims, Payouts, Risk Level)
│
├── 📈 Risk Forecast
│   ├── Current conditions (Rainfall, AQI, Curfew)
│   ├── 7-day payout trend chart
│   ├── Next week forecast (Expected Claims, Projected Payout, Weather Outlook)
│   └── Advisory alerts
│
└── 💳 Payouts
    ├── Settlement stats (Total Paid, Settled, Processing, Flagged)
    └── Transaction history table (Txn ID, Worker, Zone, Event, Amount, Status)
```

---

## ⚡ Parametric Insurance Flow (Core Logic)

```
 ┌──────────────┐     ┌───────────────┐     ┌──────────────┐
 │   ONBOARD    │     │   MONITOR     │     │   TRIGGER    │
 │              │     │               │     │              │
 │ Worker signs │────▶│ System tracks │────▶│ Event passes │
 │ up, picks    │     │ weather, AQI, │     │ threshold    │
 │ plan & zone  │     │ curfews 24/7  │     │ (e.g. Rain   │
 │              │     │               │     │  > 20mm/hr)  │
 └──────────────┘     └───────────────┘     └──────┬───────┘
                                                   │
                                                   ▼
 ┌──────────────┐     ┌───────────────┐     ┌──────────────┐
 │    PAYOUT    │     │  FRAUD CHECK  │     │  AUTO-CLAIM  │
 │              │     │               │     │              │
 │ Amount sent  │◀────│ Score < 0.7?  │◀────│ Claim auto-  │
 │ to worker's  │ YES │ Pass!         │     │ created for  │
 │ UPI account  │     │ Score ≥ 0.7?  │     │ all active   │
 │              │     │ → FLAGGED     │     │ workers in   │
 └──────────────┘     └───────────────┘     │ affected zone│
                                            └──────────────┘
```

---

## 🌧️ Example: Rain Event in Kondapur, Hyderabad

```
 TIME       EVENT
 ─────────────────────────────────────────────────────────────
 4:15 PM    IMD rainfall data crosses 73mm/hr threshold
            Kondapur zone automatically ACTIVATED
                        │
 4:16 PM    System auto-creates claims for 48 active
            workers registered in Kondapur zone
                        │
 4:17 PM    Fraud scoring runs on all 48 claims:
            ├── 46 claims PASS (score < 0.7)
            └──  2 claims FLAGGED (score ≥ 0.7)
                        │
 4:18 PM    ₹21,600 total payout processed
            Workers see ₹480/hr credited to UPI
            ├── Worker Dashboard: "PAID" badge appears
            ├── Admin Queue: claims move to SETTLED
            └── Insurer Payouts: transactions logged
```

---

## 🏷️ 6 Trigger Events

| #  | Event           | Threshold         | Data Source     |
|----|-----------------|-------------------|-----------------|
| 1  | 🌧️ Heavy Rain   | > 20mm/hr         | IMD Weather API |
| 2  | 📊 Extreme AQI  | > 300             | AQI Sensors     |
| 3  | 💨 Severe Wind   | > 60km/h          | IMD Weather API |
| 4  | ⚡ Prolonged Flood| Waterlog alert    | City Systems    |
| 5  | 🚫 Curfew/Bandh | Government order  | State Alerts    |
| 6  | 🔧 Platform Outage| App-level outage | Platform APIs   |

---

## 🔐 Demo Credentials

| Role     | Email                    | Password     |
|----------|--------------------------|--------------|
| Worker   | rider@gigfinance.app     | rider123     |
| Admin    | admin@gigfinance.io      | admin123     |
| Insurer  | insurer@gigfinance.io    | insurer123   |

---

## 🗂️ Project Structure

```
src/
├── App.jsx                          # Root — routing (Landing → Login → Console)
├── index.css                        # Global styles (light theme, Inter font)
├── main.jsx                         # React entry point
├── data/
│   └── mockData.js                  # Users, screens, plans, claims
├── components/
│   ├── LandingPage.jsx              # Public homepage
│   ├── auth/
│   │   └── AuthPanel.jsx            # Role-based login (Worker/Admin/Insurer)
│   └── common/
│       └── Sidebar.jsx              # Shared sidebar navigation
├── features/
│   ├── user/
│   │   ├── UserConsole.jsx          # Worker layout
│   │   └── screens/
│   │       ├── DashboardScreen.jsx  # Worker dashboard
│   │       ├── PolicyScreen.jsx     # My Policy details
│   │       ├── ClaimsScreen.jsx     # My Claims history
│   │       └── NotificationsScreen.jsx # Notifications
│   ├── admin/
│   │   ├── AdminConsole.jsx         # Admin layout
│   │   └── screens/
│   │       ├── AdminDashboardScreen.jsx # Admin overview
│   │       ├── EventMonitorScreen.jsx   # Live events monitor
│   │       ├── QueueScreen.jsx          # Claims + fraud queue
│   │       └── WorkersScreen.jsx        # Worker registry
│   └── insurer/
│       ├── InsurerConsole.jsx       # Insurer layout
│       └── screens/
│           ├── InsurerOverviewScreen.jsx # Financial overview
│           ├── ZoneAnalyticsScreen.jsx   # Zone breakdown
│           ├── RiskForecastScreen.jsx    # Risk predictions
│           └── PayoutsScreen.jsx         # Payout history
```

---

## 🎨 Design System

| Token            | Value              | Usage                        |
|------------------|--------------------|------------------------------|
| Background       | `#f0f0f5`          | Main page background         |
| Cards            | `#ffffff`          | All content cards            |
| Border           | `#e5e5ea`          | Card & input borders         |
| Text Primary     | `#1a1a2e`          | Headings, bold text          |
| Text Secondary   | `#5a5a72`          | Body text, labels            |
| Text Muted       | `#9898a9`          | Subtitles, timestamps        |
| Accent (Blue)    | `#4361ee`          | Active states, CTAs, links   |
| Success (Green)  | `#16a34a`          | PAID, ACTIVE, healthy        |
| Warning (Orange) | `#ea580c`          | PROCESSING, medium risk      |
| Danger (Red)     | `#dc2626`          | FLAGGED, BLOCKED, high risk  |
| Font             | Inter (400–700)    | All text                     |
| Border Radius    | **0px**            | Sharp, square corners        |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/GigFinance.git
cd GigFinance

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory, ready for deployment.

---

## 📦 Tech Stack

| Technology | Purpose                           |
|------------|-----------------------------------|
| React 19   | UI framework                      |
| Vite 6     | Build tool & dev server           |
| Inter Font | Typography (Google Fonts)         |
| Inline CSS | Styling (no Tailwind/Chakra)      |

---

## 🧠 Backend Mapping (For Reference)

This frontend directly maps to the following backend services:

```
┌─────────────────┐     ┌──────────────────┐
│  Frontend Page   │     │  Backend Service  │
├─────────────────┤     ├──────────────────┤
│ Onboarding Form │ ──▶ │ RiderProfile API │
│ Quote Screen    │ ──▶ │ Pricing Service  │
│ Policy Screen   │ ──▶ │ Policy Service   │
│ Event Monitor   │ ──▶ │ DisruptionEvent  │
│ Claims Screen   │ ──▶ │ Claim Service    │
│ Fraud Panel     │ ──▶ │ Fraud Scoring    │
│ Payouts Screen  │ ──▶ │ Payout Service   │
└─────────────────┘     └──────────────────┘
```

---

## 📊 Key Metrics Displayed

### Worker Dashboard
- **Coverage This Week**: Weekly coverage cap (₹1,200)
- **Total Earnings Protected**: Sum of all claim payouts (₹4,847)
- **Premium This Week**: Weekly premium amount (₹57)

### Admin Dashboard
- **Active Policies**: 247 (↑ 12 this week)
- **Live Disruptions**: 3 (with live indicator)
- **Payout This Week**: ₹38,400
- **Loss Ratio**: 71% (HEALTHY badge)

### Insurer Dashboard
- **Premiums Collected**: ₹1,24,800/month
- **Claims Paid**: ₹88,400/month
- **Loss Ratio**: 71% (target: 60-80%)
- **Net Surplus**: ₹36,400/month

---

## 🏆 Demo Flow

### Worker Demo
```
1. Open app → Landing page with product overview
2. Click "Worker Login" → Select Worker role
3. Auto-fill credentials → Sign in
4. See live rain alert banner ("PROCESSING...")
5. View policy details and trigger conditions
6. Check claims history with PAID/PROCESSING badges
7. Review notifications timeline
```

### Admin Demo
```
1. Login as Admin
2. See overview with 247 active policies, 3 live disruptions
3. Navigate to Live Events → see rainfall TRIGGERED
4. Check Queue → fraud scores, FLAGGED claims
5. View Workers → full worker registry
```

### Insurer Demo
```
1. Login as Insurer
2. See premiums vs claims bars (71% loss ratio)
3. Navigate to Zone Analytics → zone-wise risk breakdown
4. Check Risk Forecast → next week projections
5. View Payouts → full transaction history
```

---

## 📄 License

MIT License — Built for the Guidewire Hackathon 2026.

---

<p align="center">
  <strong>GigFinance</strong> — Because delivery workers deserve protection that works as fast as they do.
</p>

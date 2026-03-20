import { useState } from "react";
import { insurerScreens } from "../../data/mockData";
import Sidebar from "../../components/common/Sidebar";
import InsurerOverview from "./screens/InsurerOverviewScreen";
import ZoneAnalytics from "./screens/ZoneAnalyticsScreen";
import RiskForecast from "./screens/RiskForecastScreen";
import PayoutsScreen from "./screens/PayoutsScreen";

const s = {
  layout: { display: "flex", minHeight: "100vh", background: "#f0f0f5" },
  main: { flex: 1, overflow: "auto" },
  content: { padding: "28px 32px 40px" },
};

function InsurerConsole({ session, onLogout }) {
  const [selected, setSelected] = useState(insurerScreens[0]);

  return (
    <div style={s.layout}>
      <Sidebar
        screens={insurerScreens}
        selected={selected}
        onSelect={setSelected}
        roleBadge="Insurer"
        roleBadgeColor="orange"
        onLogout={onLogout}
      />
      <div style={s.main}>
        <div style={s.content}>
          {selected === "Overview" && <InsurerOverview />}
          {selected === "Zone Analytics" && <ZoneAnalytics />}
          {selected === "Risk Forecast" && <RiskForecast />}
          {selected === "Payouts" && <PayoutsScreen />}
        </div>
      </div>
    </div>
  );
}

export default InsurerConsole;

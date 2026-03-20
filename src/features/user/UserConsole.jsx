import { useState } from "react";
import { claimSeed, plans, userScreens } from "../../data/mockData";
import Sidebar from "../../components/common/Sidebar";
import WorkerDashboard from "./screens/DashboardScreen";
import PolicyScreen from "./screens/PolicyScreen";
import ClaimsScreen from "./screens/ClaimsScreen";
import NotificationsScreen from "./screens/NotificationsScreen";

const s = {
  layout: { display: "flex", minHeight: "100vh", background: "#f0f0f5" },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "auto" },
  content: { padding: "28px 32px 40px", flex: 1 },
};

function UserConsole({ session, onLogout }) {
  const [selected, setSelected] = useState(userScreens[0]);
  const [claims] = useState(claimSeed);
  const [selectedPlan] = useState(plans[0]);
  const totalPaid = claims.reduce((s, c) => s + c.amount, 0);

  return (
    <div style={s.layout}>
      <Sidebar
        screens={userScreens}
        selected={selected}
        onSelect={setSelected}
        roleBadge="Worker"
        roleBadgeColor="green"
        onLogout={onLogout}
      />
      <div style={s.main}>
        <div style={s.content}>
          {selected === "Dashboard" && <WorkerDashboard session={session} selectedPlan={selectedPlan} totalPaid={totalPaid} claims={claims} />}
          {selected === "My Policy" && <PolicyScreen selectedPlan={selectedPlan} />}
          {selected === "My Claims" && <ClaimsScreen claims={claims} totalPaid={totalPaid} />}
          {selected === "Notifications" && <NotificationsScreen />}
        </div>
      </div>
    </div>
  );
}

export default UserConsole;

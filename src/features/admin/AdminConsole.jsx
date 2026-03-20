import { useState } from "react";
import { adminScreens } from "../../data/mockData";
import Sidebar from "../../components/common/Sidebar";
import AdminOverview from "./screens/AdminDashboardScreen";
import LiveEventsScreen from "./screens/EventMonitorScreen";
import QueueScreen from "./screens/QueueScreen";
import WorkersScreen from "./screens/WorkersScreen";

const s = {
  layout: { display: "flex", minHeight: "100vh", background: "#f0f0f5" },
  main: { flex: 1, overflow: "auto" },
  content: { padding: "28px 32px 40px" },
};

function AdminConsole({ session, onLogout }) {
  const [selected, setSelected] = useState(adminScreens[0]);

  return (
    <div style={s.layout}>
      <Sidebar
        screens={adminScreens}
        selected={selected}
        onSelect={setSelected}
        roleBadge="Admin"
        roleBadgeColor="blue"
        onLogout={onLogout}
      />
      <div style={s.main}>
        <div style={s.content}>
          {selected === "Overview" && <AdminOverview />}
          {selected === "Live Events" && <LiveEventsScreen />}
          {selected === "Queue" && <QueueScreen />}
          {selected === "Workers" && <WorkersScreen />}
        </div>
      </div>
    </div>
  );
}

export default AdminConsole;

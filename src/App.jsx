import { useState } from "react";
import LandingPage from "./components/LandingPage";
import AuthPanel from "./components/auth/AuthPanel";
import UserConsole from "./features/user/UserConsole";
import AdminConsole from "./features/admin/AdminConsole";
import InsurerConsole from "./features/insurer/InsurerConsole";
import { initialUsers } from "./data/mockData";

function App() {
  const [users] = useState(initialUsers);
  const [authError, setAuthError] = useState("");
  const [session, setSession] = useState(null);
  const [page, setPage] = useState("landing"); // "landing" | "login"
  const [selectedRole, setSelectedRole] = useState("user");
  const [form, setForm] = useState({ email: "", password: "" });

  const goToLogin = (role) => {
    if (role) setSelectedRole(role);
    setPage("login");
    setAuthError("");
    setForm({ email: "", password: "" });
  };

  const goToLanding = () => {
    setPage("landing");
    setAuthError("");
    setForm({ email: "", password: "" });
  };

  const handleAuth = () => {
    setAuthError("");
    if (!form.email || !form.password) {
      setAuthError("Please enter email and password.");
      return;
    }
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === form.email.toLowerCase() &&
        u.password === form.password &&
        u.role === selectedRole,
    );
    if (!found) {
      setAuthError("Invalid credentials for the selected role.");
      return;
    }
    setSession(found);
  };

  const logout = () => {
    setSession(null);
    setPage("landing");
    setAuthError("");
    setForm({ email: "", password: "" });
  };

  // Logged in
  if (session) {
    if (session.role === "admin") return <AdminConsole session={session} onLogout={logout} />;
    if (session.role === "insurer") return <InsurerConsole session={session} onLogout={logout} />;
    return <UserConsole session={session} onLogout={logout} />;
  }

  // Landing
  if (page === "landing") {
    return <LandingPage onLogin={goToLogin} />;
  }

  // Login
  return (
    <AuthPanel
      selectedRole={selectedRole}
      setSelectedRole={(r) => { setSelectedRole(r); setAuthError(""); }}
      form={form}
      setForm={setForm}
      authError={authError}
      onSubmit={handleAuth}
      onBackToHome={goToLanding}
    />
  );
}

export default App;

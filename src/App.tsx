import React, { Suspense, useState } from "react";
import { AppProvider, useAppContext } from "./context";
import { TENANTS } from "./mockData";
import type { Role } from "./types";

const LeadsModule = React.lazy(() => import("./Components/leads/LeadsModule"));
const CallLogsModule = React.lazy(
  () => import("./Components/calls/CallLogsModule")
);
const SettingsModule = React.lazy(
  () => import("./Components/settings/SettingsModule")
);

type View = "leads" | "calls" | "settings";

const AppShell: React.FC = () => {
  const { user, setTenant, setRole } = useAppContext();
  const [view, setView] = useState<View>("leads");

  const handleRoleChange = (role: Role) => {
    setRole(role);
    if (role === "agent" && view === "settings") {
      setView("leads");
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-title">Multi-Tenant Sales Dashboard</div>
        <div className="app-header-meta">
          <span className="tag tag-tenant">
            Tenant:&nbsp;
            {TENANTS.find((t) => t.id === user.tenant)?.name}
          </span>
          <span className="tag tag-role">
            Role:&nbsp;
            {user.role === "admin" ? "Admin" : "Agent"}
          </span>
        </div>
      </header>
      <main className="app-main">
        <aside className="sidebar">
          <div className="select-group">
            <span className="select-label">Tenant</span>
            <select
              className="select"
              value={user.tenant}
              onChange={(e) => setTenant(e.target.value as typeof user.tenant)}
            >
              {TENANTS.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.name}
                </option>
              ))}
            </select>
          </div>
          <div className="select-group">
            <span className="select-label">Role</span>
            <select
              className="select"
              value={user.role}
              onChange={(e) => handleRoleChange(e.target.value as Role)}
            >
              <option value="admin">Admin</option>
              <option value="agent">Agent</option>
            </select>
          </div>
          <nav className="nav">
            <button
              type="button"
              className={`nav-button ${
                view === "leads" ? "nav-button-active" : ""
              }`}
              onClick={() => setView("leads")}
            >
              <span>Leads</span>
              <span className="nav-pill">Core</span>
            </button>
            <button
              type="button"
              className={`nav-button ${
                view === "calls" ? "nav-button-active" : ""
              }`}
              onClick={() => setView("calls")}
            >
              <span>Call Logs</span>
              <span className="nav-pill">Core</span>
            </button>
            <button
              type="button"
              className={`nav-button ${
                view === "settings" ? "nav-button-active" : ""
              }`}
              onClick={() => setView("settings")}
              disabled={user.role !== "admin"}
            >
              <span>Settings</span>
              <span className="nav-pill">Admin</span>
            </button>
          </nav>
        </aside>
        <section className="content">
          <Suspense
            fallback={
              <div className="empty-state">Loading module for {view}…</div>
            }
          >
            {view === "leads" && <LeadsModule />}
            {view === "calls" && <CallLogsModule />}
            {view === "settings" && <SettingsModule />}
          </Suspense>
        </section>
      </main>
    </div>
  );
};

export const App: React.FC = () => (
  <AppProvider>
    <AppShell />
  </AppProvider>
);

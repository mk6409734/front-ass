import React from 'react';
import { useAppContext } from '../../context';

const SettingsModule: React.FC = () => {
  const { user } = useAppContext();

  if (user.role !== 'admin') {
    return (
      <>
        <div className="content-header">
          <div>
            <div className="content-title">Settings</div>
            <div className="content-subtitle">
              Only admins can access tenant configuration. Agents see a locked view.
            </div>
          </div>
        </div>
        <div className="empty-state">
          You are signed in as an agent. Settings are not available for this role.
        </div>
      </>
    );
  }

  return (
    <>
      <div className="content-header">
        <div>
          <div className="content-title">Tenant Settings</div>
          <div className="content-subtitle">
            Mocked configuration surface area to demonstrate admin-only capabilities.
          </div>
        </div>
        <div className="content-controls">
          <span className="pill">Admin-only module</span>
        </div>
      </div>
      <div className="settings-grid">
        <div className="settings-card">
          <div className="settings-card-title">Lead lifecycle</div>
          <div className="settings-card-body">
            Configure which statuses are available and default SLA thresholds for follow-ups.
            (Mocked – no persistence; demonstrates module structure.)
          </div>
        </div>
        <div className="settings-card">
          <div className="settings-card-title">Agent permissions</div>
          <div className="settings-card-body">
            In this demo, agents have read-only access to leads and call logs. This card signals
            where per-tenant RBAC policies would be managed.
          </div>
        </div>
        <div className="settings-card">
          <div className="settings-card-title">Reporting</div>
          <div className="settings-card-body">
            Aggregated views and export options would live here as a separate, reusable module.
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsModule;


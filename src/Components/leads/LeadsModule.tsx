import React, { useMemo, useState } from 'react';
import { useAppContext } from '../../context';
import type { LeadStatus } from '../../types';

const statusOptions: { value: LeadStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'closed', label: 'Closed' },
];

const statusClassName = (status: LeadStatus): string => {
  switch (status) {
    case 'new':
      return 'status-pill status-new';
    case 'contacted':
      return 'status-pill status-contacted';
    case 'qualified':
      return 'status-pill status-qualified';
    case 'closed':
      return 'status-pill status-closed';
  }
};

const LeadsModule: React.FC = () => {
  const { leads, user, updateLeadStatus } = useAppContext();
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('all');

  const visibleLeads = useMemo(
    () =>
      statusFilter === 'all'
        ? leads
        : leads.filter((lead) => lead.status === statusFilter),
    [leads, statusFilter],
  );

  return (
    <>
      <div className="content-header">
        <div>
          <div className="content-title">Leads</div>
          <div className="content-subtitle">
            Tenant-specific list of sales leads with basic status management.
          </div>
        </div>
        <div className="content-controls">
          <span className="pill">
            Scope: current tenant only – switching tenants changes the data view.
          </span>
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'all')}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {visibleLeads.length === 0 ? (
        <div className="empty-state">
          No leads for this tenant with the selected filters.
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Status</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {visibleLeads.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td className="muted">{lead.phone}</td>
                <td>
                  {user.role === 'admin' ? (
                    <select
                      className="inline-input"
                      value={lead.status}
                      onChange={(e) =>
                        updateLeadStatus(lead.id, e.target.value as LeadStatus)
                      }
                    >
                      {statusOptions
                        .filter((s) => s.value !== 'all')
                        .map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <span className={statusClassName(lead.status)}>
                      {
                        statusOptions.find(
                          (s) => s.value === lead.status,
                        )?.label
                      }
                    </span>
                  )}
                </td>
                <td>
                  {user.role === 'agent' && (
                    <span className="badge badge-warning">
                      View only (agent role)
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};

export default LeadsModule;


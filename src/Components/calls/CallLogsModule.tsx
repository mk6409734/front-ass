import React, { useMemo, useState } from 'react';
import { useAppContext } from '../../context';

type OutcomeFilter = 'all' | 'connected' | 'voicemail' | 'no-answer' | 'callback-scheduled';

const outcomeLabel: Record<Exclude<OutcomeFilter, 'all'>, string> = {
  connected: 'Connected',
  voicemail: 'Voicemail',
  'no-answer': 'No answer',
  'callback-scheduled': 'Callback scheduled',
};

const outcomeOptions: { value: OutcomeFilter; label: string }[] = [
  { value: 'all', label: 'All outcomes' },
  { value: 'connected', label: 'Connected' },
  { value: 'voicemail', label: 'Voicemail' },
  { value: 'no-answer', label: 'No answer' },
  { value: 'callback-scheduled', label: 'Callback scheduled' },
];

const formatDuration = (seconds: number): string => {
  if (!seconds) return '—';
  const mins = Math.floor(seconds / 60);
  const sec = seconds % 60;
  if (mins === 0) return `${sec}s`;
  return `${mins}m ${sec.toString().padStart(2, '0')}s`;
};

const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

const CallLogsModule: React.FC = () => {
  const { callLogs, user } = useAppContext();
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('all');

  const visibleLogs = useMemo(
    () =>
      outcomeFilter === 'all'
        ? callLogs
        : callLogs.filter((log) => log.outcome === outcomeFilter),
    [callLogs, outcomeFilter],
  );

  return (
    <>
      <div className="content-header">
        <div>
          <div className="content-title">Call Logs</div>
          <div className="content-subtitle">
            Interaction history per tenant. Data is read-only for all roles.
          </div>
        </div>
        <div className="content-controls">
          <span className="pill">Role: {user.role === 'admin' ? 'Admin' : 'Agent'} – read only</span>
          <select
            className="filter-select"
            value={outcomeFilter}
            onChange={(e) => setOutcomeFilter(e.target.value as OutcomeFilter)}
          >
            {outcomeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {visibleLogs.length === 0 ? (
        <div className="empty-state">
          No call logs for this tenant with the selected filters.
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Lead</th>
              <th>Date / Time</th>
              <th>Duration</th>
              <th>Outcome</th>
            </tr>
          </thead>
          <tbody>
            {visibleLogs.map((log) => (
              <tr key={log.id}>
                <td>{log.leadName}</td>
                <td className="muted">{formatDateTime(log.datetime)}</td>
                <td>{formatDuration(log.durationSec)}</td>
                <td>
                  <span className="status-pill status-contacted">
                    {outcomeLabel[log.outcome]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
};

export default CallLogsModule;


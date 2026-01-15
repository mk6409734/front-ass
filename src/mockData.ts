import type { CallLog, Lead, Tenant, TenantId } from './types';

export const TENANTS: Tenant[] = [
  { id: 'org-a', name: 'Organization A' },
  { id: 'org-b', name: 'Organization B' },
];

const baseLeads: Omit<Lead, 'tenantId'>[] = [
  { id: 'l1', name: 'Alice Johnson', phone: '+1 555-0101', status: 'new' },
  { id: 'l2', name: 'Brian Lee', phone: '+1 555-0102', status: 'contacted' },
  { id: 'l3', name: 'Carla Gomez', phone: '+1 555-0103', status: 'qualified' },
  { id: 'l4', name: 'Dinesh Patel', phone: '+1 555-0104', status: 'closed' },
];

export const LEADS_BY_TENANT: Record<TenantId, Lead[]> = {
  'org-a': baseLeads.map((l) => ({ ...l, id: `a-${l.id}`, tenantId: 'org-a' })),
  'org-b': baseLeads.map((l, index) => ({
    ...l,
    id: `b-${l.id}`,
    tenantId: 'org-b',
    status: index % 2 === 0 ? 'contacted' : l.status,
  })),
};

export const CALL_LOGS_BY_TENANT: Record<TenantId, CallLog[]> = {
  'org-a': [
    {
      id: 'a-c1',
      tenantId: 'org-a',
      leadId: 'a-l1',
      leadName: 'Alice Johnson',
      datetime: '2026-01-14T15:15:00Z',
      durationSec: 260,
      outcome: 'connected',
    },
    {
      id: 'a-c2',
      tenantId: 'org-a',
      leadId: 'a-l2',
      leadName: 'Brian Lee',
      datetime: '2026-01-14T16:00:00Z',
      durationSec: 45,
      outcome: 'voicemail',
    },
  ],
  'org-b': [
    {
      id: 'b-c1',
      tenantId: 'org-b',
      leadId: 'b-l3',
      leadName: 'Carla Gomez',
      datetime: '2026-01-13T11:30:00Z',
      durationSec: 120,
      outcome: 'callback-scheduled',
    },
    {
      id: 'b-c2',
      tenantId: 'org-b',
      leadId: 'b-l4',
      leadName: 'Dinesh Patel',
      datetime: '2026-01-12T10:05:00Z',
      durationSec: 0,
      outcome: 'no-answer',
    },
  ],
};


export type TenantId = 'org-a' | 'org-b';

export interface Tenant {
  id: TenantId;
  name: string;
}

export type Role = 'admin' | 'agent';

export interface UserContext {
  tenant: TenantId;
  role: Role;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';

export interface Lead {
  id: string;
  tenantId: TenantId;
  name: string;
  phone: string;
  status: LeadStatus;
}

export interface CallLog {
  id: string;
  tenantId: TenantId;
  leadId: string;
  leadName: string;
  datetime: string;
  durationSec: number;
  outcome: 'connected' | 'voicemail' | 'no-answer' | 'callback-scheduled';
}


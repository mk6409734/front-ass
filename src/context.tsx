import React, { createContext, useContext, useMemo, useState } from "react";
import type {
  Lead,
  LeadStatus,
  Role,
  TenantId,
  UserContext,
  CallLog,
} from "./types";
import { CALL_LOGS_BY_TENANT, LEADS_BY_TENANT } from "./mockData";

interface AppState {
  user: UserContext;
  leads: Lead[];
  callLogs: CallLog[];
}

interface AppContextValue extends AppState {
  setTenant: (tenant: TenantId) => void;
  setRole: (role: Role) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const useAppContext = (): AppContextValue => {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return value;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserContext>({
    tenant: "org-a",
    role: "admin",
  });

  const [leadsByTenant, setLeadsByTenant] = useState(LEADS_BY_TENANT);

  const state: AppState = useMemo(
    () => ({
      user,
      leads: leadsByTenant[user.tenant],
      callLogs: CALL_LOGS_BY_TENANT[user.tenant],
    }),
    [user, leadsByTenant]
  );

  const setTenant = (tenant: TenantId) => {
    setUser((prev) => ({ ...prev, tenant }));
  };

  const setRole = (role: Role) => {
    setUser((prev) => ({ ...prev, role }));
  };

  const updateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeadsByTenant((prev) => {
      const current = prev[user.tenant];
      return {
        ...prev,
        [user.tenant]: current.map((l) =>
          l.id === leadId ? { ...l, status } : l
        ),
      };
    });
  };

  const value: AppContextValue = {
    ...state,
    setTenant,
    setRole,
    updateLeadStatus,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

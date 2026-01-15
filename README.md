## Multi-Tenant Sales Dashboard (Frontend Only)

This project is a small React + TypeScript frontend that models a **multi-tenant SaaS sales dashboard** with:

- **Tenants**: Organization A, Organization B
- **Roles**: Admin, Agent
- **Modules**: Leads, Call Logs, Settings (admin-only mock)

No backend is implemented; data and authentication are mocked in the frontend.

---

### How to run

- **Install dependencies**:

```bash
npm install
```

- **Start dev server**:

```bash
npm run dev
```

Open the printed `localhost` URL in a browser.

---

### Tenancy & Authentication Model

- The current user context is represented as:
  - **Tenant**: one of `org-a`, `org-b`
  - **Role**: `admin` or `agent`
- User context is stored in a simple React state container (`AppProvider`) in `modules/app/context.tsx`.
- There is **no real authentication**; switching tenant/role is done via dropdowns in the left sidebar and treated as if another user signed in.
- **Tenant isolation**:
  - Leads (`LEADS_BY_TENANT`) and call logs (`CALL_LOGS_BY_TENANT`) are keyed by `tenantId`.
  - The provider derives the active `leads` and `callLogs` from the current tenant only.
  - Switching tenant swaps the underlying collections, so all module UIs automatically update.

---

### Role-Based Access Control (RBAC)

Roles are enforced entirely on the client:

- **Admin**
  - Full access to Leads (can edit lead status in-place using a dropdown).
  - Read-only access to Call Logs.
  - Access to the Settings module (tenant configuration mock cards).
- **Agent**
  - **Leads**: view-only; status is shown as non-editable pills, and a badge clarifies "View only (agent role)".
  - **Call Logs**: view-only, same as admin.
  - **Settings**:
    - The navigation item is disabled.
    - If navigated programmatically, the module still guards itself and shows a locked/empty state.

RBAC checks live in:

- `AppShell` (navigation enable/disable, redirect when switching from admin to agent).
- Feature modules:
  - `LeadsModule` conditionally renders editable dropdown vs. read-only pill based on `user.role`.
  - `SettingsModule` returns a locked view when `user.role !== 'admin'`.

---


# 📋 Task Manager — JPMLSolutions Portfolio

A full-stack enterprise task management application built on the Microsoft Power Platform, demonstrating end-to-end development capabilities across Canvas Apps, Dataverse, Power Automate, PCF Controls, and Azure.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Canvas App (End Users)                │
│  ScrHome │ TaskList │ NewTask │ TaskDetail │ Kanban │ Profile │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                  Microsoft Dataverse                     │
│  tbl_Tasks │ tbl_Users │ tbl_TaskComments               │
│  dic_Statuses │ dic_Priorities │ dic_Roles               │
│  tbl_NotificationTemplates                               │
└──────────┬──────────────────────────┬───────────────────┘
           │                          │
┌──────────▼──────────┐  ┌────────────▼──────────────────┐
│   Power Automate    │  │        Azure                   │
│  Flow_TaskAssigned  │  │  App Registration              │
│  Flow_TaskInReview  │  │  Key Vault (lealsolutions-kv)  │
│  Flow_TaskApproved  │  │  Storage Account               │
│  Flow_TaskOverdue   │  └────────────────────────────────┘
└─────────────────────┘
           │
┌──────────▼──────────────────────────────────────────────┐
│         Notifications (Email + Microsoft Teams)          │
│         Template-driven via tbl_NotificationTemplates    │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Power Apps Canvas App — Desktop, Modern Controls |
| Custom Control | PCF Kanban Board — React + TypeScript |
| Database | Microsoft Dataverse |
| Automation | Power Automate Cloud Flows |
| Notifications | Office 365 Outlook + Microsoft Teams |
| Identity | Azure App Registration (Service Principal) |
| Secrets | Azure Key Vault |
| CLI | Power Platform CLI (pac) |
| Source Control | GitHub |

---

## 📱 Screens

### ScrHome — Dashboard
Landing screen showing task metrics, My Tasks gallery, Pending Approval gallery (Manager/Admin only), and status distribution progress bars.

### Screen_TaskList — Task List
Full task list with live search, status/priority/assignee filters, and sort. Gallery items sourced from `colAllTasks` (flattened via `AddColumns`).

### Screen_NewTask — Create Task
Manual controls + `Patch()` pattern. Field validation via `varShowErrors` boolean. No Form control used anywhere in the app.

### Screen_TaskDetail — Task Detail & Edit
`locEditMode` toggle pattern — display and edit controls stacked at the same X/Y, toggled by `Visible`. Includes comments section (tbl_TaskComments) and Approve button (Admin + In Review only).

### Screen_Profile — User Profile
Display-only. Shows current user's name, email, role badge (coloured pill), and active status. Role and Active are admin-only via Model-driven App — demonstrates data governance.

### Screen_Kanban — Kanban Board (PCF)
Custom PCF control built in React + TypeScript. Columns driven dynamically from `dic_Statuses`. Cards show title, priority pill, assignee initials, and due date with overdue highlighting. Card click navigates to Screen_TaskDetail via `notifyOutputChanged` + Timer pattern.

---

## 🗄️ Dataverse Schema

### Dictionary Tables
| Table | Purpose |
|---|---|
| `dic_Statuses` | Task statuses with color and sort order |
| `dic_Priorities` | Task priorities with color and sort order |
| `dic_Roles` | User roles (Admin, Manager, User) |
| `tbl_NotificationTemplates` | Email/Teams notification templates with placeholders |

### Main Tables
| Table | Purpose |
|---|---|
| `tbl_Tasks` | Core task records with lookup references |
| `tbl_Users` | Application users with role assignment |
| `tbl_TaskComments` | Task comments (separate table, not JSON on tbl_Tasks) |

**Publisher prefixes:** `crb7a_` (core columns) · `jpml_` (custom lookup/relationship columns)

---

## ⚡ Power Automate Flows

All flows follow a **Try/Catch architecture** with **template-driven notifications** via `tbl_NotificationTemplates`.

| Flow | Trigger | Recipient | Status |
|---|---|---|---|
| `Flow_TaskAssigned` | Row added/modified — jpml_assignedto changed | Assigned To | ✅ Built |
| `Flow_TaskInReview` | Row modified — jpml_status = In Review | Manager | 🔄 Planned |
| `Flow_TaskApproved` | Row modified — jpml_status = Done | Assigned To | 🔄 Planned |
| `Flow_TaskOverdue` | Scheduled daily 08:00 | AssignedTo + Manager | 🔄 Planned |

### Notification Template Placeholders
`{TaskTitle}` · `{AssignedToName}` · `{ManagerName}` · `{DueDate}` · `{PriorityName}` · `{ApprovedByName}` · `{FlowName}` · `{ErrorMessage}` · `{ErrorTime}`

---

## 🔧 PCF Kanban Control

### Project Structure
```
PCF/KanbanPCF/
├── KanbanControl/
│   ├── ControlManifest.Input.xml   ← declares tasksJson input + selectedTaskId output
│   ├── index.ts                    ← PCF lifecycle — parses JSON, builds columns
│   ├── KanbanBoard.tsx             ← React class component — columns + drag events
│   ├── KanbanCard.tsx              ← card component — title, priority, assignee, date
│   └── types.ts                   ← TypeScript interfaces
└── KanbanSolution/                 ← Power Platform solution wrapper
```

### Key Technical Decisions
- **JSON string input** instead of dataset — Canvas PCF dataset controls cannot expose lookup field values (`getFormattedValue()` returns null for lookup columns)
- **Class components** instead of hooks — PCF test harness ships its own React instance causing "Invalid hook call" with functional components
- **Version bump required** on every deploy — Canvas App caches PCF bundle; manifest version change forces reload

### Build & Deploy
```bash
# 1. Bump version in ControlManifest.Input.xml
# 2. Build PCF
cd PCF/KanbanPCF && npm run build

# 3. Package solution
cd PCF/KanbanSolution && dotnet build

# 4. Deploy
pac solution import --path ./bin/Debug/KanbanSolution.zip

# 5. Publish all customizations in Power Platform portal
```

---

## ☁️ Azure Setup

| Resource | Details |
|---|---|
| Tenant | JPMLSolutions.onmicrosoft.com |
| App Registration | PowerAutomate-Service (Client ID: fe0fb11d-...) |
| Key Vault | lealsolutions-kv — West Europe |
| Secrets | TenantID, ClientID, ClientSecret |
| Storage Account | lealsolutionslogs — Key Vault diagnostic logs |

---

## 📁 Repository Structure

```
JPMLSolutions-TaskManager/
├── README.md
├── Docs/
│   ├── Azure/
│   │   └── Azure_Setup.docx
│   ├── Dataverse/
│   │   └── Dataverse_Schema.docx
│   ├── PowerApps/
│   │   ├── ScrHome/ScrHome.docx
│   │   ├── Screen_TaskList/Screen_TaskList.docx
│   │   ├── Screen_NewTask/Screen_NewTask.docx
│   │   ├── Screen_TaskDetail/Screen_TaskDetail.docx
│   │   ├── Screen_Profile/Screen_Profile.docx
│   │   └── Screen_Kanban/Screen_Kanban_PCF.docx
│   └── PowerAutomate/
│       └── PowerAutomate_Flows.docx
├── PCF/
│   └── KanbanPCF/                  ← PCF source code
├── Solution/
│   └── PortfolioTasksManagement_1_0_0_1.zip
└── Screenshots/
    ├── 01_ScrHome.png
    ├── 02_Screen_TaskList.png
    ├── 03_Screen_NewTask.png
    ├── 04_Screen_TaskDetail_Display.png
    ├── 05_Screen_TaskDetail_Edit.png
    ├── 06_Screen_Profile.png
    └── 07_Screen_Kanban.png
```

---

## 🎯 Certification Roadmap

- [ ] PL-900 — Microsoft Power Platform Fundamentals
- [ ] PL-200 — Microsoft Power Platform Functional Consultant
- [ ] PL-400 — Microsoft Power Platform Developer

---

## 👨‍💻 Author

**João Maia Leal** — Freelance Power Platform Developer  
JPMLSolutions · Porto, Portugal  
[LinkedIn](https://linkedin.com/in/) · [GitHub](https://github.com/)

---

*Built with Microsoft Power Platform · React · TypeScript · Azure*

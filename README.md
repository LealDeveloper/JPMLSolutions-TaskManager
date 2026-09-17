# 📋 Task Manager (Portfolio)

<div align="center">

![Power Platform](https://img.shields.io/badge/Power%20Platform-Dataverse%20%2B%20Power%20Apps-0078D4?style=for-the-badge)
![Portfolio](https://img.shields.io/badge/Project-Task%20Manager-6A5ACD?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Portfolio%20Ready-2ECC71?style=for-the-badge)

</div>

A full-stack enterprise task management application built on Microsoft Power Platform, showcasing end-to-end delivery across Canvas Apps, Dataverse, Power Automate, PCF controls, and Azure integration patterns.

This project demonstrates how a low-code platform can support business process orchestration, data governance, user experience design, and custom UI extensions in a realistic enterprise scenario.

---

## 🎯 Business Value

The Task Manager solution is designed for teams that need a structured way to manage work requests, approvals, ownership, and execution visibility.

It supports scenarios such as:

- task creation and assignment
- approval workflows and manager review
- status tracking with filters and dashboards
- kanban visualization for work-in-progress
- audit and operational transparency through Dataverse records

---

## 🏗️ Architecture Overview

```text
┌────────────────────────────────────────────────────────────────────┐
│                     Canvas App (End Users)                         │
│  Home │ Tasks │ New Task │ Task Detail │ Kanban │ Profile         │
└──────────────────────────────┬─────────────────────────────────────┘
                               │
                    ┌──────────▼────────────┐
                    │   Microsoft Dataverse  │
                    │ tbl_Tasks              │
                    │ tbl_Users              │
                    │ tbl_TaskComments       │
                    │ dic_Statuses           │
                    │ dic_Priorities         │
                    │ dic_Roles              │
                    │ tbl_NotificationTemplates │
                    └──────────┬────────────┘
                               │
                 ┌─────────────▼─────────────┐
                 │      Power Automate        │
                 │ • Flow_TaskAssigned        │
                 │ • Flow_TaskInReview        │
                 │ • Flow_TaskApproved        │
                 │ • Flow_TaskOverdue         │
                 └─────────────┬─────────────┘
                               │
                    ┌──────────▼────────────┐
                    │        Azure           │
                    │ App Registration       │
                    │ Key Vault              │
                    │ Storage / Diagnostics  │
                    └───────────────────────┘
```

---

## ⚙️ Solution Components

### Canvas app areas

| Screen | Purpose |
|---|---|
| `ScrHome` | Dashboard with KPI indicators and task summaries |
| `Screen_TaskList` | Search, sort, and filter tasks across the backlog |
| `Screen_NewTask` | Create new item with validation and business logic |
| `Screen_TaskDetail` | View, edit, and approve task details |
| `Screen_Profile` | Display user information and role metadata |
| `Screen_Kanban` | Board-based work management using a PCF control |

### Dataverse model

| Table | Purpose |
|---|---|
| `tbl_Tasks` | Core task records and work item lifecycle |
| `tbl_Users` | User profile and role assignment data |
| `tbl_TaskComments` | Comments and discussion history per task |
| `dic_Statuses` | Status values and ordering |
| `dic_Priorities` | Priority configuration and display metadata |
| `dic_Roles` | User roles such as Admin, Manager, and User |
| `tbl_NotificationTemplates` | Template-driven notifications and messages |

### Power Automate flows

| Flow | Trigger | Recipient | Status |
|---|---|---|---|
| `Flow_TaskAssigned` | Task assigned or modified | Assigned user | Built |
| `Flow_TaskInReview` | Task moved to In Review | Manager | Planned |
| `Flow_TaskApproved` | Task approved or completed | Assigned user | Planned |
| `Flow_TaskOverdue` | Scheduled daily check | Users + Manager | Planned |

---

## 📱 User Experience Highlights

- live task gallery with filtering and sorting
- approval flow logic for managers and admins
- kanban-style visual organization using PCF
- role-aware display patterns and governance
- modern controls and custom logic built without model-driven form dependency

---

## 🔧 PCF Kanban Control

The custom component implemented in the `PCF/KanbanPCF` project adds a richer task board experience.

### Key design decisions

- JSON input model for task data instead of dataset-driven controls
- React class components to avoid hook conflicts inside the PCF host
- version-based bundle refresh to ensure updated control behavior after deployment

### Project structure

```text
PCF/KanbanPCF/
├── KanbanControl/
│   ├── ControlManifest.Input.xml
│   ├── index.ts
│   ├── KanbanBoard.tsx
│   ├── KanbanCard.tsx
│   └── types.ts
├── package.json
├── pcfconfig.json
├── eslint.config.mjs
├── tsconfig.json
├── KanbanPCF.pcfproj
└── node_modules/
```

---

## ☁️ Azure and Security

This solution uses Microsoft platform services for identity and secret handling:

- Azure App Registration for service identity
- Azure Key Vault for secure configuration
- Power Platform CLI for deployment and environment management
- Dataverse as the single source of truth for operational data

---

## 🧩 Solution Package

The repository includes the exported solution package in `Solution/`:

```text
Solution/
├── PortfolioTasksManagement_1_0_0_1_managed.zip
└── README.md
```

This package represents the managed solution export used for delivery and portfolio demonstration.

---

## 📁 Repository Structure

```text
JPMLSolutions-TaskManager/
├── README.md
├── .gitignore
├── Docs/
│   ├── Azure/
│   │   └── Azure_Setup.docx
│   ├── Dataverse/
│   │   └── Dataverse_Schema.docx
│   ├── PowerApps/
│   │   ├── ScrHome.docx
│   │   ├── Screen_TaskList.docx
│   │   ├── Screen_NewTask.docx
│   │   ├── Screen_TaskDetail.docx
│   │   ├── Screen_Profile.docx
│   │   └── Screen_Kanban_PCF.docx
│   └── PowerAutomate/
│       └── PowerAutomate_Flows.docx
├── PCF/
│   └── KanbanPCF/
├── Screenshots/
│   ├── Screen_Home.png
│   ├── Screen_Kanban.png
│   ├── Screen_NewTask.png
│   ├── Screen_Profile.png
│   └── Screen_TaskList.png
├── Solution/
│   ├── PortfolioTasksManagement_1_0_0_1_managed.zip
│   └── README.md
└── .git/
```

---

## 🚀 Recommended Next Enhancements

1. add richer approval history and audit reporting
2. expand flow coverage for overdue and escalated work
3. include notification analytics and SLA tracking
4. add additional user role scenarios and access validation
5. integrate task data with external systems or Power BI dashboards

---

## 📌 Portfolio Notes

This project demonstrates a complete Microsoft Power Platform solution architecture, combining:

- front-end experience design
- custom component engineering
- Dataverse data modeling
- operational workflow automation
- enterprise app governance patterns

It is a strong example of how business applications can be delivered with low-code tools while still supporting real-world complexity.

---

## 👤 Author

JPMLSolutions / LealDeveloper

import os

docs_dir = r"d:\websiteproject\MINIMINESSALESBD\docs"
os.makedirs(docs_dir, exist_ok=True)

documents = {
    "00_Project_Overview.md": """# 00 Project Overview

## M-Mines Business Platform (MMBP) v1.0

### Executive Summary
The M-Mines Business Platform (MMBP) is a custom AI-enabled CRM built on the open-source **Twenty CRM** engine, aimed at Sales and Business Development teams. Future iterations will integrate directly with **ERPNext** to cover operations, procurement, inventory, finance, and manufacturing.

### Technology Stack
- **Backend/CRM Engine**: Twenty CRM (Open Source)
- **Database**: PostgreSQL
- **Frontend**: Custom Next.js / React application (Branded UI for M-Mines)
- **Deployment**: Docker on Hostinger VPS
- **Future Integration**: ERPNext

### Core Modules (Phase 1)
- Sales Module
- Business Development (BD) Module
""",

    "01_Product_Vision.md": """# 01 Product Vision

## Vision Statement
To create an intuitive, AI-driven business growth platform that empowers M-Mines' Sales and Business Development teams to manage prospects, leads, quotations, and projects without the clutter of a full ERP. The system will serve as the front-office operations platform, seamlessly integrating with ERPNext in the future for back-office operations.

## Key Objectives
1. **Remove Vendor Lock-in**: Build on Twenty CRM.
2. **Branded Experience**: A custom Next.js frontend to match the M-Mines brand (Gold/Black color scheme).
3. **AI-Enabled Workflows**: Native AI integration for drafting emails, summarizing transcripts, and predicting sales trends.
4. **Modularity**: Ensure clear boundaries between CRM (Twenty) and ERP (ERPNext).
""",

    "02_PRD.md": """# 02 Product Requirements Document (PRD)

## Target Audience
- Sales Team
- Business Development Team
- Executive Leadership

## Key Features
1. **Authentication & Authorization**: Handled via Twenty API.
2. **Customer & Prospect Management**: Custom objects for distinct pipelines.
3. **Quotation & Orders**: Create, track, and export quotations as PDFs.
4. **Activity Tracking**: Meetings, Tasks, Emails, Calls.
5. **AI Integration**: AI Assistant on every page (e.g., summarize customer history).

## Non-Functional Requirements
- **Performance**: Sub-second API responses.
- **Security**: Row-level security for team isolation.
- **Responsiveness**: Mobile-friendly Next.js web application.
""",

    "03_BRD.md": """# 03 Business Requirements Document (BRD)

## Business Context
M-Mines requires a platform to manage the complete lifecycle from prospecting (BD) to confirmed orders (Sales). Operational tasks (Production, Stores, QA/QC) will be handled by ERPNext.

## Success Metrics
- 100% adoption by Sales and BD teams.
- 30% reduction in time spent drafting quotations and emails (via AI).
- Complete visibility of the BD pipeline for the CEO.

## Business Process Scope
- Lead Qualification
- RFQ (Request for Quotation) Tracking
- Opportunity Management
- Customer Visits and Samples
""",

    "04_SRS.md": """# 04 Software Requirements Specification (SRS)

## System Features
### Frontend (Next.js)
- Role-based dashboards (Sales, BD, CEO).
- Custom UI components utilizing M-Mines brand colors.
- GraphQL integration with Twenty CRM.

### Backend (Twenty CRM)
- Custom objects definition (Projects, RFQs, Suppliers, etc.).
- Webhooks and workflow automation (e.g., Lead -> Quotation -> Order).

## Interfaces
- **API**: GraphQL / REST from Twenty CRM.
- **Database**: Direct PostgreSQL access for complex reporting if needed.
""",

    "05_System_Architecture.md": """# 05 System Architecture

## High-Level Architecture

```mermaid
graph TD
    User((Users)) -->|Web Browser| Frontend[Next.js Custom UI]
    Frontend -->|GraphQL/REST| CRM[Twenty CRM API]
    CRM --> DB[(PostgreSQL)]
    CRM --> AI[AI Services / OpenAI]
    
    subgraph Future
    CRM -.->|Integration Layer| ERP[ERPNext]
    ERP -.-> ERP_DB[(MariaDB)]
    end
```

## Responsibilities
- **Next.js**: Presentation, routing, custom M-Mines UX.
- **Twenty CRM**: Authentication, Object Data mapping, Workflows, Search.
- **PostgreSQL**: System of record for CRM data.
""",

    "06_Infrastructure.md": """# 06 Infrastructure Architecture

## Deployment Strategy
- **Provider**: Hostinger VPS (Ubuntu 24.04)
- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Traefik / Nginx with Let's Encrypt SSL

## Network Flow
Internet -> Hostinger VPS -> Traefik (Port 80/443) -> Next.js Frontend (Port 3000)
Traefik -> Twenty CRM Backend (API)
""",

    "07_Database.md": """# 07 Database Architecture

## Engine
PostgreSQL (Managed via Twenty CRM ORM)

## Core Schema Strategy
Instead of raw SQL schemas, MMBP relies on Twenty CRM's Object schema definition. Twenty handles the underlying tables, foreign keys, and indexes.

- `customer` table
- `prospect` table
- `opportunity` table
- `quotation` table
- `sales_order` table
""",

    "08_Twenty_Object_Model.md": """# 08 Twenty Object Model

## Core Objects
1. **Customer**: Verified clients.
2. **Prospect**: Unverified leads (BD).
3. **Project**: Linked to Customers and Opportunities.
4. **RFQ (Request for Quotation)**: Sourced from prospects/customers.
5. **Sales Quote**: Proposed pricing.
6. **Sales Order**: Confirmed orders.
7. **Task / Meeting / Note**: Standard activity objects.
""",

    "09_ERD.md": """# 09 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CUSTOMER ||--o{ PROJECT : "has"
    CUSTOMER ||--o{ OPPORTUNITY : "creates"
    PROSPECT ||--o{ RFQ : "requests"
    OPPORTUNITY ||--o{ SALES_QUOTE : "generates"
    SALES_QUOTE ||--o| SALES_ORDER : "converted to"
    CUSTOMER ||--o{ ACTIVITY : "tracks"
```
""",

    "10_User_Roles.md": """# 10 User Roles

1. **Admin**: Full access to Twenty CRM backend and custom UI settings.
2. **Sales Representative**: Access to Lead, Customer, Quote, and Order objects.
3. **Sales Manager**: Overviews team pipeline, approval rights for discounts.
4. **BD Representative**: Access to Prospects, RFQs, Samples, and Target accounts.
5. **CEO / Executive**: Read-only global access with Executive Dashboards.
""",

    "11_Permissions.md": """# 11 Permissions Matrix

| Object | Admin | Sales Rep | BD Rep | CEO |
|--------|-------|-----------|--------|-----|
| Customers | CRUD | CRUD (Own) | Read | Read |
| Prospects | CRUD | Read | CRUD (Own) | Read |
| Quotations | CRUD | CRUD (Own) | Read | Read |
| RFQs | CRUD | Read | CRUD (Own) | Read |
""",

    "12_Sales_Module.md": """# 12 Sales Module

## Scope
Manage the pipeline from qualified lead to finalized Sales Order.

## Key Views
- **Pipeline Kanban**: Drag and drop opportunities across stages.
- **Quotation Builder**: Generate PDF quotes.
- **Customer 360**: Timeline of all activities, emails, and past orders.
""",

    "13_BD_Module.md": """# 13 Business Development (BD) Module

## Scope
Manage the prospecting phase, early RFQs, and target market segmentations.

## Key Views
- **Prospecting Board**: Target accounts and outreach tracking.
- **Sample Tracking**: Track material samples sent to prospects.
- **Tender Pipeline**: Manage large government or corporate tenders.
""",

    "14_UI_System.md": """# 14 UI System & Architecture

## Framework
- **Next.js** (App Router)
- **Tailwind CSS**
- **shadcn/ui** components

## Principles
- **Fast Navigation**: Keyboard shortcuts (Cmd+K).
- **Side Panels**: Slide-out panels for quick edits without losing context.
- **Branding**: Adhere to M-Mines color palette.
""",

    "15_Design_System.md": """# 15 Design System

## Colors (Based on m-mines.com)
- **Primary**: Gold / Deep Yellow (e.g., `#FFD700` or extracted from website)
- **Background**: Dark Mode by default (Black / Dark Slate)
- **Text**: Off-white / Light Grey for readability
- **Accents**: White, Muted Gold

## Typography
- **Headings**: Modern Sans-Serif (e.g., Inter or Roboto)
- **Body**: Clean, readable typography.
""",

    "16_Workflows.md": """# 16 Workflows

## 1. Quotation to Order
1. Sales Rep drafts Quotation.
2. Status = `Sent`.
3. Customer approves.
4. Automation: Create `Sales Order`, change status to `Won`.

## 2. RFQ Follow-up
1. BD Rep logs an RFQ.
2. Automation: Create a follow-up Task for 3 days later.
""",

    "17_AI.md": """# 17 AI Features

## Native Twenty AI + Custom Integration
- **Customer Summarization**: AI button to read all notes/emails and generate a 3-bullet summary.
- **Email Drafting**: Generate reply drafts based on context.
- **Pipeline Prediction**: Flag stagnant deals.
""",

    "18_Integrations.md": """# 18 Integrations

- **Email**: SMTP/IMAP sync via Twenty CRM.
- **Calendar**: Google Calendar / Outlook sync via Twenty.
- **ERPNext**: (Future Phase) Synchronize Customers and Orders.
""",

    "19_ERPNext.md": """# 19 ERPNext Integration Blueprint (Future)

## Synchronization Strategy
- **One-Way Sync**: Twenty -> ERPNext for Master Data (Customers).
- **Two-Way Sync**: Sales Orders (Created in Twenty -> Processed in ERPNext -> Status updated back to Twenty).

## Integration Layer
A small Node.js microservice or webhooks from Twenty pushing to ERPNext REST API.
""",

    "20_Deployment.md": """# 20 Deployment Guide (Hostinger VPS)

## Prerequisites
- Ubuntu 24.04 VPS
- Docker & Docker Compose
- Domain name mapped to VPS IP

## Steps
1. SSH into VPS.
2. Clone repository.
3. Configure `.env` for Twenty CRM and PostgreSQL.
4. Run `docker-compose up -d`.
5. Deploy Next.js frontend on port 3000.
6. Configure Traefik / Nginx reverse proxy.
""",

    "21_Antigravity.md": """# 21 Antigravity Developer Guide

## Operating Manual for AI Assistant
- **Context**: You are building the MMBP using Next.js and Twenty CRM.
- **Rules**: 
  1. Do not modify Twenty core code. Use Custom Objects and GraphQL.
  2. Frontend must use Tailwind and shadcn/ui.
  3. Work feature-by-feature. Test locally before moving on.
""",

    "22_Testing.md": """# 22 Testing Strategy

## Layers
1. **Frontend**: Jest and React Testing Library for components.
2. **E2E**: Cypress or Playwright for critical user flows (e.g., creating an order).
3. **API**: Postman or automated tests for Twenty custom GraphQL endpoints.
""",

    "23_Roadmap.md": """# 23 Product Roadmap

## Phase 1: CRM Foundation
- Twenty CRM Deployment
- Custom Objects setup
- Roles & Permissions

## Phase 2: Custom UI
- Next.js Dashboard
- Sales Pipeline View
- BD Target View

## Phase 3: Operations & ERP
- ERPNext Setup
- Integration Webhooks
"""
}

for filename, content in documents.items():
    filepath = os.path.join(docs_dir, filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Successfully generated all markdown files in", docs_dir)

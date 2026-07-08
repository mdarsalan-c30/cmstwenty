# 05 System Architecture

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

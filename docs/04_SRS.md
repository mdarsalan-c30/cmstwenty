# 04 Software Requirements Specification (SRS)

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

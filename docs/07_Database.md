# 07 Database Architecture

## Engine
PostgreSQL (Managed via Twenty CRM ORM)

## Core Schema Strategy
Instead of raw SQL schemas, MMBP relies on Twenty CRM's Object schema definition. Twenty handles the underlying tables, foreign keys, and indexes.

- `customer` table
- `prospect` table
- `opportunity` table
- `quotation` table
- `sales_order` table

# 09 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CUSTOMER ||--o{ PROJECT : "has"
    CUSTOMER ||--o{ OPPORTUNITY : "creates"
    PROSPECT ||--o{ RFQ : "requests"
    OPPORTUNITY ||--o{ SALES_QUOTE : "generates"
    SALES_QUOTE ||--o| SALES_ORDER : "converted to"
    CUSTOMER ||--o{ ACTIVITY : "tracks"
```

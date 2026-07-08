# 19 ERPNext Integration Blueprint (Future)

## Synchronization Strategy
- **One-Way Sync**: Twenty -> ERPNext for Master Data (Customers).
- **Two-Way Sync**: Sales Orders (Created in Twenty -> Processed in ERPNext -> Status updated back to Twenty).

## Integration Layer
A small Node.js microservice or webhooks from Twenty pushing to ERPNext REST API.

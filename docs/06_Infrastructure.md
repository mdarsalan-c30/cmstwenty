# 06 Infrastructure Architecture

## Deployment Strategy
- **Provider**: Hostinger VPS (Ubuntu 24.04)
- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Traefik / Nginx with Let's Encrypt SSL

## Network Flow
Internet -> Hostinger VPS -> Traefik (Port 80/443) -> Next.js Frontend (Port 3000)
Traefik -> Twenty CRM Backend (API)

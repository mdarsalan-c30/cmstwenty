# 20 Deployment Guide (Hostinger VPS)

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

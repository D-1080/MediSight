# MediSight (Mono-repo)

Hybrid architecture:
- **gateway/**: Django + DRF for CRUD, auth, admin, audit
- **inference/**: FastAPI for low-latency ML predictions + SHAP
- **frontend/**: Next.js app
- **worker/**: Celery for training/batch jobs/PDFs

## Quickstart
```bash
# 1) copy envs and adjust
cp infra/docker/.env.example infra/docker/.env 

# 2) run all services
docker compose -f infra/docker/docker-compose.yml up --build

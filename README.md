# MediSight

MediSight is a healthcare decision-support prototype. Open a patient visit, request a demonstration risk score, and inspect the measurements that contributed most to it. An analytics dashboard summarizes visit activity and groups scores into low, medium and high ranges.

## Follow a visit through the code

1. The [Next.js interface](frontend/app/visits) presents visits and their details.
2. The [Django REST gateway](gateway/clinic/views.py) sends visit features to FastAPI and associates the returned prediction with the visit.
3. The [scoring function](inference/app/model.py) normalizes the available measurements, applies fixed weights, and passes their sum through a sigmoid. It returns up to five signed contributions ranked by absolute size. The score illustrates the workflow and has no established clinical interpretation.
4. The [analytics page](frontend/app/analytics/page.tsx) summarizes patient, visit and prediction counts and plots the distribution of scores.

See the [earlier MediSight notebooks](https://github.com/D-1080/MediSight-v1/tree/HEAD/notebooks) for the separate notebook project.

## Local setup

From the repository root, copy [the environment template](infra/docker/.env.example) to infra/docker/.env and configure local credentials. Start the services with Docker Compose:

```sh
docker compose -f infra/docker/docker-compose.yml up --build
```

Open the [frontend](http://localhost:3000) or [FastAPI documentation](http://localhost:8001/docs).

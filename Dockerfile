FROM node:22-bookworm-slim AS frontend
WORKDIR /ui
COPY frontend/package*.json ./
RUN npm ci --legacy-peer-deps
COPY frontend/ ./
ENV NEXT_PUBLIC_API_BASE="" NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM python:3.11-slim-bookworm
RUN apt-get update && apt-get install -y --no-install-recommends nginx-light supervisor libstdc++6 && rm -rf /var/lib/apt/lists/*
WORKDIR /srv
COPY gateway/requirements.txt gateway/requirements.txt
COPY inference/requirements.txt inference/requirements.txt
RUN pip install --no-cache-dir -r gateway/requirements.txt -r inference/requirements.txt
COPY gateway/ gateway/
COPY inference/ inference/
COPY --from=frontend /usr/local/bin/node /usr/local/bin/node
COPY --from=frontend /ui/.next/standalone/ ui/
COPY --from=frontend /ui/.next/static/ ui/.next/static/
COPY deploy/ deploy/
ENV PORT=10000 NEXT_TELEMETRY_DISABLED=1 PYTHONUNBUFFERED=1
CMD ["sh", "/srv/deploy/start.sh"]

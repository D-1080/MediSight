FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# OS deps for psycopg2 + reportlab (jpeg/zlib/freetype)
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      build-essential libpq-dev \
      libjpeg-dev zlib1g-dev libfreetype6-dev \
 && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . /app
EXPOSE 8000
CMD ["/bin/sh", "-lc", "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"]

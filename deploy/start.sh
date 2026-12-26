set -eu
: "${DJANGO_SECRET_KEY:?Set the Django signing secret}"
: "${INFER_SECRET:?Set the internal inference secret}"
: "${DJANGO_DB_HOST:?Set the Neon host}"
: "${DJANGO_DB_NAME:?Set the Neon database}"
: "${DJANGO_DB_USER:?Set the Neon role}"
: "${DJANGO_DB_PASSWORD:?Set the Neon password}"
export ALLOWED_HOSTS="${RENDER_EXTERNAL_HOSTNAME:?Missing Render hostname}"
export DJANGO_DEBUG=0 PGSSLMODE=require INFER_BASE_URL=http://127.0.0.1:8001
sed "s/PORT_PLACEHOLDER/${PORT}/" /srv/deploy/nginx.conf > /tmp/medisight-nginx.conf
python /srv/gateway/manage.py migrate --noinput
python /srv/deploy/smoke.py
exec supervisord -n -c /srv/deploy/services.conf

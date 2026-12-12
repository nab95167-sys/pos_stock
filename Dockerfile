# Multi-stage Non-Root Dockerfile for Cambodia Print & Frame Pro POS Backend (Django + Gunicorn)
FROM python:3.12-slim AS builder

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /build
COPY backend/requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim AS runtime

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DJANGO_SETTINGS_MODULE=pos_core.settings.prod

# Create dedicated non-root application user
RUN groupadd --gid 10001 posapp && \
    useradd --uid 10001 --gid posapp --create-home --shell /usr/sbin/nologin posapp

WORKDIR /app
COPY --from=builder /install /usr/local
COPY --chown=posapp:posapp backend/ /app/

USER posapp
EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/api/v1/health/', timeout=3)" || exit 1

CMD ["gunicorn", "pos_core.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3", "--timeout", "30", "--access-logfile", "-"]

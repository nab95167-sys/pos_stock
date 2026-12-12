# Production Deployment & DevOps Guide (Docker & Dokploy)

**Application**: Cambodia Print & Frame Pro — POS & ERP System  
**Stack**: Static SPA Frontend (Nginx Unprivileged) + Python Django / DRF + Gunicorn + PostgreSQL 16  

---

## 1. Environment Separation Strategy

Maintain four isolated environments with separate databases, secrets, and domains:

| Environment | `DJANGO_SETTINGS_MODULE` | `DEBUG` | TLS/HTTPS | Purpose |
| :--- | :--- | :---: | :---: | :--- |
| **Development** | `pos_core.settings.dev` | `True` | Optional (`localhost`) | Local coding & unit testing |
| **SIT** | `pos_core.settings.sit` | `False` | Recommended | Automated API + sync integration tests |
| **UAT** | `pos_core.settings.uat` | `False` | Mandatory | Business owner & cashier acceptance testing |
| **Production** | `pos_core.settings.prod` | `False` | **Mandatory (HSTS)** | Live store operations (manual release approval required) |

---

## 2. Container Security Architecture

- **Backend (`Dockerfile`)**: Multi-stage Python 3.12-slim build running Gunicorn as non-root user `posapp` (`UID 10001`), with `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges:true`, and healthcheck `GET /api/v1/health/`.
- **Frontend (`Dockerfile.frontend` + `deploy/nginx.conf`)**: Non-root `nginxinc/nginx-unprivileged:1.27-alpine` (`UID 101`) copying **only** `index.html`, `css/`, `js/pos-bundle.js`, and `assets/` (never `backend/`, `apps-script/`, `scratch/`, `.env`, or backups). Enforces HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cache-Control: no-store`, and strict CSP (`script-src 'self'; frame-ancestors 'none'`).
- **Database**: PostgreSQL 16 on an internal Docker bridge network (port `5432` is NOT exposed publicly).

---

## 3. Deploying on Dokploy

1. **Create a Dokploy Compose Project** linked to your Git repository (deploy from a protected release branch/tag only — never auto-deploy unreviewed commits to Production).
2. **Configure Environment Variables** in Dokploy Secrets (use `.env.example` as reference; never commit `.env`):
   - `DJANGO_SETTINGS_MODULE=pos_core.settings.prod`
   - `DJANGO_SECRET_KEY` (>= 50 random characters)
   - `DJANGO_ALLOWED_HOSTS=pos.yourshop.com`
   - `CORS_ALLOWED_ORIGINS=https://pos.yourshop.com`
   - `CSRF_TRUSTED_ORIGINS=https://pos.yourshop.com`
   - `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_SSLMODE=require`
   - Optional server-side integration secrets: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `BAKONG_WEBHOOK_SECRET`, `GAS_SYNC_URL`, `GAS_SYNC_TOKEN`
3. **Configure Domain & TLS**: Attach your HTTPS domain to the `frontend` service (`port 8080`) in Dokploy (Traefik auto-provisions Let's Encrypt TLS certificates).
4. **Run Initial Database Migrations & Super Admin Setup** inside the `backend` container:
   ```bash
   docker compose exec backend python manage.py migrate --noinput
   docker compose exec backend python manage.py createsuperuser
   ```
5. **Verify Health Endpoints**:
   - Frontend: `GET https://pos.yourshop.com/healthz` → `200 ok`
   - Backend + DB: `GET https://pos.yourshop.com/api/v1/health/` → `200 {"status":"ok","database":true}`

---

## 4. Recommended CI/CD Security Gates (GitLab CI / GitHub Actions)

Before any merge or production approval:
1. **Secret Detection**: `gitleaks detect --no-git`
2. **Frontend Build & Regression Tests**: `node scripts/build-bundle.js && node tests/security-regression.test.js`
3. **Backend API & Security Tests**: `python backend/manage.py test pos_api`
4. **SAST**: Semgrep (`--config p/owasp-top-ten --config p/django --config p/javascript`)
5. **SCA & Container Scanning**: `trivy fs .` and `trivy image <built-image>` (fail on Critical/High CVEs)
6. **Manual Approval Gate**: Require explicit sign-off before promoting from UAT to Production.

# Backup & Disaster Recovery Guide

**Application**: Cambodia Print & Frame Pro — POS & ERP System  

---

## 1. Browser / Offline Backup System (`js/security/backup-service.js`)

### Versioned Format (`PRINTPRO_BACKUP` Schema v3)
Every exported backup contains:
- `format`: `"PRINTPRO_BACKUP"`
- `schema_version`: `3`
- `created_at` & `created_by` (staff ID, name, role)
- `checksum_sha256`: SHA-256 digest of the serialized payload for tamper/corruption detection
- `counts`: record counts for all 14 operational tables (`users`, `products`, `invoices`, `payments`, `refunds`, `shifts`, etc.)
- `encrypted`: `true` or `false`
  - When encrypted with a user password (min 8 chars): **AES-256-GCM** using a key derived via **PBKDF2-SHA256 (150,000 iterations)** with random 16-byte salt and 12-byte IV.
- **Secret Stripping**: Transient integration tokens (`telegram_bot_token`, `cloud_sync_token`) are automatically stripped from exported backups.

### Safe Restoration Workflow
1. **Authorization**: Only `SUPER_ADMIN` or `ADMIN` (`BACKUP_RESTORE` permission) may restore a backup.
2. **Validation & Preview**: `BackupService.inspectAndValidate()` decrypts (if encrypted), verifies the SHA-256 checksum, checks schema types, detects duplicate invoice IDs, and previews record counts before touching live data.
3. **Explicit Confirmation**: Restoration refuses to run unless `confirmed === true`.
4. **Automatic Pre-Restore Snapshot**: Before overwriting live storage, `BackupService` saves an automatic pre-restore snapshot (`printpro_pre_restore_snapshot`) and logs the operation in `printpro_backup_history` and `AuditLogService`.
5. **Atomic Rollback on Failure**: Restoration commits via `StorageEngine.writeAtomicAsync()`; if a `QuotaExceededError` or write error occurs, all keys automatically roll back to their pre-restore state.

---

## 2. PostgreSQL Production Backup & Recovery Strategy

### Automated Daily Encrypted Backups
Run daily via cron / Dokploy scheduled job using a dedicated read-only backup role:

```bash
#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date -u +"%Y%m%dT%H%M%SZ")
FILE="/backups/pos_${STAMP}.sql.gz"
pg_dump -h "$POSTGRES_HOST" -U "$POSTGRES_BACKUP_USER" -d "$POSTGRES_DB" --format=custom \
  | gzip -9 > "$FILE"
sha256sum "$FILE" > "${FILE}.sha256"
# Encrypt before uploading to off-site S3 / GCS / Backblaze with object lock enabled
gpg --batch --yes --symmetric --cipher-algo AES256 --passphrase-file /run/secrets/backup_pass "$FILE"
```

### Retention Policy
- **Daily backups**: Retain 30 days
- **Weekly backups**: Retain 12 weeks
- **Monthly backups**: Retain 7 years (for Cambodian financial/tax record keeping)

### Recovery Procedure & Restore Drill
1. Download the target encrypted backup and verify `.sha256` checksum.
2. Decrypt into an isolated staging/UAT database first (`pg_restore --clean --if-exists -d pos_uat_restore`).
3. Verify row counts and financial reconciliation (`SUM(invoices.grand_total_cents)` vs `SUM(payments.amount_cents) + SUM(invoices.balance_due_cents)`).
4. Document RTO (target <= 30 minutes) and RPO (target <= 24 hours, or <= 5 minutes with WAL archiving) after every quarterly restore drill.

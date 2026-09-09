#!/usr/bin/env bash
# Idempotently start the local PostgreSQL cluster and provision the dev role/database.
set -euo pipefail

PG_VERSION="16"
PG_CLUSTER="main"
DB_NAME="cursoragent"
DB_USER="app"
DB_PASSWORD="app"

if ! command -v pg_isready >/dev/null 2>&1; then
  echo "PostgreSQL client tools not found; run scripts/cloud-install.sh first." >&2
  exit 1
fi

if ! pg_isready -q -h localhost -p 5432; then
  echo "Starting PostgreSQL cluster ${PG_VERSION}/${PG_CLUSTER}..."
  sudo pg_ctlcluster "${PG_VERSION}" "${PG_CLUSTER}" start
fi

for _ in $(seq 1 30); do
  if pg_isready -q -h localhost -p 5432; then
    break
  fi
  sleep 1
done

if ! pg_isready -q -h localhost -p 5432; then
  echo "PostgreSQL did not become ready in time." >&2
  exit 1
fi

sudo -u postgres psql -v ON_ERROR_STOP=1 <<SQL
DO \$\$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${DB_USER}') THEN
    CREATE ROLE ${DB_USER} LOGIN PASSWORD '${DB_PASSWORD}';
  END IF;
END
\$\$;
ALTER ROLE ${DB_USER} CREATEDB;
SQL

if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname = '${DB_NAME}'" | grep -q 1; then
  sudo -u postgres createdb -O "${DB_USER}" "${DB_NAME}"
fi

echo "PostgreSQL is ready (database '${DB_NAME}', role '${DB_USER}')."

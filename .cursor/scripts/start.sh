#!/usr/bin/env bash
# Per-boot reconciliation: bring up PostgreSQL, ensure the app role/database
# exist, and apply pending Prisma migrations. Safe to run repeatedly.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

DB_USER="cursoragent"
DB_PASSWORD="cursoragent"
DB_NAME="cursoragent"
PG_VERSION="$(ls /usr/lib/postgresql | sort -V | tail -1)"

if ! pg_isready -q -h localhost -p 5432; then
  echo "Starting PostgreSQL cluster ${PG_VERSION}/main..."
  sudo pg_ctlcluster "${PG_VERSION}" main start
fi

for _ in $(seq 1 30); do
  if pg_isready -q -h localhost -p 5432; then
    break
  fi
  sleep 1
done
pg_isready -h localhost -p 5432

if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='${DB_USER}'" | grep -q 1; then
  echo "Creating role ${DB_USER}..."
  # CREATEDB lets Prisma provision its shadow database for `prisma migrate dev`.
  sudo -u postgres psql -c "CREATE ROLE ${DB_USER} LOGIN CREATEDB PASSWORD '${DB_PASSWORD}';"
fi

if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1; then
  echo "Creating database ${DB_NAME}..."
  sudo -u postgres createdb -O "${DB_USER}" "${DB_NAME}"
fi

if [ ! -f .env ]; then
  echo "Creating .env from .env.example..."
  cp .env.example .env
fi

echo "Applying Prisma migrations..."
npx prisma migrate deploy

echo "start.sh complete."

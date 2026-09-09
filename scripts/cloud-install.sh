#!/usr/bin/env bash
# Idempotent repository bootstrap for Cloud Agents.
# Installs system + node dependencies, prepares the database, and applies migrations.
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v psql >/dev/null 2>&1; then
  echo "Installing PostgreSQL..."
  sudo apt-get update -y
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y postgresql postgresql-contrib
fi

if [ ! -f .env ]; then
  echo "Creating .env from .env.example..."
  cp .env.example .env
fi

echo "Installing node dependencies..."
npm ci

echo "Generating Prisma client..."
npm run db:generate

./scripts/db-up.sh

set -a
# shellcheck disable=SC1091
. ./.env
set +a

echo "Applying database migrations..."
npm run db:deploy

echo "Seeding database (no-op if already seeded)..."
npm run db:seed

echo "Install complete."

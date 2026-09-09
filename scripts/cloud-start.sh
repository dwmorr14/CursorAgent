#!/usr/bin/env bash
# Per-boot reconciliation: ensure PostgreSQL is running and migrations are applied.
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  cp .env.example .env
fi

./scripts/db-up.sh

set -a
# shellcheck disable=SC1091
. ./.env
set +a

echo "Applying pending migrations..."
npm run db:deploy

echo "Environment ready."

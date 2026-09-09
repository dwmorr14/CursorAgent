#!/usr/bin/env bash
# Idempotent dependency refresh for the Cloud Agent environment.
# Installs the PostgreSQL server (system dependency) and Node dependencies.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

if ! command -v pg_ctlcluster >/dev/null 2>&1; then
  echo "Installing PostgreSQL..."
  sudo apt-get update -y
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
    postgresql postgresql-client
fi

echo "Installing Node dependencies..."
npm ci

echo "install.sh complete."

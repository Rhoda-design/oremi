#!/usr/bin/env bash
# Runs supabase/tests/rls.sql against a throwaway local Postgres (no Docker, no hosted database).
# Needs Postgres binaries: Linux (apt postgresql) or Mac (brew install postgresql@16). Mac run is UNVERIFIED.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -d /usr/lib/postgresql ]; then BIN=$(ls -d /usr/lib/postgresql/*/bin | sort -V | tail -1)
elif command -v pg_config >/dev/null; then BIN=$(pg_config --bindir)
else echo "Postgres binaries not found"; exit 1; fi
DIR=$(mktemp -d); chmod 755 "$DIR"
RUN() { if [ "$(id -u)" = 0 ]; then su postgres -c "$1"; else bash -c "$1"; fi; }
[ "$(id -u)" = 0 ] && chown postgres "$DIR"
cleanup() { RUN "$BIN/pg_ctl -D $DIR/data stop -m immediate" >/dev/null 2>&1 || true; rm -rf "$DIR"; }
trap cleanup EXIT
RUN "$BIN/initdb -D $DIR/data -A trust -U postgres" >/dev/null
RUN "$BIN/pg_ctl -D $DIR/data -o '-p 54399 -k $DIR' -w start" >/dev/null
chmod -R a+rX supabase
PSQL="$BIN/psql -h $DIR -p 54399 -U postgres -q -X"
$PSQL -c "create database oremi_test"
$PSQL -d oremi_test -f supabase/tests/rls.sql

#!/bin/bash
set -e

DATABASES=(auth back_office crm payment)

for db in "${DATABASES[@]}"; do
  psql --username "$POSTGRES_USER" --dbname postgres -tc \
    "SELECT 1 FROM pg_database WHERE datname = '$db'" \
    | grep -q 1 \
    || psql --username "$POSTGRES_USER" --dbname postgres -c "CREATE DATABASE \"$db\""
done

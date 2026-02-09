#!/bin/bash
# Telecom DB Initialization Script

echo "Initializing Telecom Database..."

DB_CONTAINER="extra_site-postgres-1"
DB_NAME="telecom_db"
DB_USER="postgres"

# Check if database exists
if docker exec ${DB_CONTAINER} psql -U ${DB_USER} -lqt | cut -d \| -f 1 | grep -qw ${DB_NAME}; then
    echo "Database ${DB_NAME} exists. Truncating tables..."
    docker exec ${DB_CONTAINER} psql -U ${DB_USER} -d ${DB_NAME} -c "DO \$\$ DECLARE r RECORD; BEGIN FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP EXECUTE 'TRUNCATE TABLE ' || quote_ident(r.tablename) || ' CASCADE'; END LOOP; END \$\$;"
else
    echo "Database ${DB_NAME} does not exist. Creating..."
    docker exec ${DB_CONTAINER} psql -U ${DB_USER} -c "CREATE DATABASE ${DB_NAME};"
fi

# Run Prisma Push (Creates tables if missing, updates schema)
echo "Running Prisma Push..."
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_ROOT"

npx prisma db push

# Run Seed
echo "Running Seed..."
npx prisma db seed

echo "Telecom Database Initialized."

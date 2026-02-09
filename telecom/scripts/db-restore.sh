#!/bin/bash
# Telecom DB Restore Script

if [ -z "$1" ]; then
  echo "Usage: ./db-restore.sh <backup_file_path>"
  exit 1
fi

BACKUP_FILE="$1"
DB_CONTAINER="extra_site-postgres-1"
DB_NAME="telecom_db"
DB_USER="postgres"

echo "Restoring Telecom Database from ${BACKUP_FILE}..."

# Terminate existing connections
echo "Terminating existing connections to ${DB_NAME}..."
docker exec ${DB_CONTAINER} psql -U ${DB_USER} -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${DB_NAME}' AND pid <> pg_backend_pid();" > /dev/null 2>&1

# Drop and Recreate Database for clean restore
echo "Recreating database..."
docker exec ${DB_CONTAINER} psql -U ${DB_USER} -c "DROP DATABASE IF EXISTS ${DB_NAME};"
docker exec ${DB_CONTAINER} psql -U ${DB_USER} -c "CREATE DATABASE ${DB_NAME};"

echo "Restoring data..."
cat ${BACKUP_FILE} | docker exec -i ${DB_CONTAINER} psql -U ${DB_USER} ${DB_NAME}

echo "Telecom Database Restored."

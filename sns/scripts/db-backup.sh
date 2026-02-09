#!/bin/bash
# SNS DB Backup Script

echo "Backing up SNS Database..."

DB_CONTAINER="extra_site-postgres-1"
DB_NAME="sns_db"
DB_USER="postgres"
BACKUP_DIR="../backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="${BACKUP_DIR}/sns_backup_${TIMESTAMP}.sql"

mkdir -p ${BACKUP_DIR}

echo "Dumping database to ${BACKUP_FILE}..."
docker exec ${DB_CONTAINER} pg_dump -U ${DB_USER} ${DB_NAME} > ${BACKUP_FILE}

echo "SNS Database Backup Complete: ${BACKUP_FILE}"

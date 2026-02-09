#!/bin/bash
# Restore ALL Databases

if [ -z "$1" ] || [ -z "$2" ] || [ -z "$3" ]; then
  echo "Usage: ./db-restore-all.sh <flight_backup_file> <sns_backup_file> <telecom_backup_file>"
  echo "You must provide backup files for ALL three databases in order: Flight, SNS, Telecom."
  exit 1
fi

FLIGHT_BACKUP=$(realpath "$1")
SNS_BACKUP=$(realpath "$2")
TELECOM_BACKUP=$(realpath "$3")

echo "Restoring ALL Databases..."

# Flight
echo "=== Flight DB Restore ==="
cd flight/scripts
./db-restore.sh "$FLIGHT_BACKUP"
cd ../../

# SNS
echo "=== SNS DB Restore ==="
cd sns/scripts
./db-restore.sh "$SNS_BACKUP"
cd ../../

# Telecom
echo "=== Telecom DB Restore ==="
cd telecom/scripts
./db-restore.sh "$TELECOM_BACKUP"
cd ../../

echo "ALL Databases Restored."

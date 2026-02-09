#!/bin/bash
# Backup ALL Databases

echo "Backing up ALL Databases (Flight, SNS, Telecom)..."

# Flight
echo "=== Flight DB Backup ==="
cd flight/scripts
./db-backup.sh
cd ../../

# SNS
echo "=== SNS DB Backup ==="
cd sns/scripts
./db-backup.sh
cd ../../

# Telecom
echo "=== Telecom DB Backup ==="
cd telecom/scripts
./db-backup.sh
cd ../../

echo "ALL Databases Backed Up."

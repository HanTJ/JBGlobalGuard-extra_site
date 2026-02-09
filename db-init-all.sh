#!/bin/bash
# Initialize ALL Databases

echo "Initializing ALL Databases (Flight, SNS, Telecom)..."

# Flight
echo "=== Flight DB Init ==="
cd flight/scripts
./db-init.sh
cd ../../

# SNS
echo "=== SNS DB Init ==="
cd sns/scripts
./db-init.sh
cd ../../

# Telecom
echo "=== Telecom DB Init ==="
cd telecom/scripts
./db-init.sh
cd ../../

echo "ALL Databases Initialized."

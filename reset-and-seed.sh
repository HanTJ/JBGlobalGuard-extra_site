#!/bin/bash
set -e

echo "🛑 Stopping containers and removing volumes (Full Database Reset)..."
docker compose down -v

echo "🚀 Starting containers..."
docker compose up -d

echo "⏳ Waiting for PostgreSQL to be ready..."
until docker exec extra_site-postgres-1 pg_isready -U postgres; do
  echo "Sleeping for 2 seconds..."
  sleep 2
done

echo "✅ PostgreSQL is ready!"

# Wait a bit more to ensure databases are created by init-db.sh
sleep 2

echo "📦 Running Migrations..."

echo "👉 Flight Service Migration..."
cd flight
DATABASE_URL="postgresql://postgres:password@localhost:5432/flight_db" npx prisma migrate deploy
cd ..

echo "👉 SNS Service Migration..."
cd sns
DATABASE_URL="postgresql://postgres:password@localhost:5432/sns_db" npx prisma migrate deploy
cd ..

echo "👉 Telecom Service Migration..."
cd telecom
DATABASE_URL="postgresql://postgres:password@localhost:5432/telecom_db" npx prisma migrate deploy
cd ..

echo "🌱 Seeding Initial Data..."

# Telecom Seed
echo "👉 Seeding Telecom Plans..."
docker exec extra_site-postgres-1 psql -U postgres -d telecom_db -c "
INSERT INTO \"Plan\" (id, name, description, price, data, minutes, \"createdAt\", \"updatedAt\") VALUES 
('plan_basic', '베이직 요금제 (Basic Plan)', '합리적인 가격의 기본 데이터 및 통화 제공', 30000, '5GB', '100분', NOW(), NOW()), 
('plan_premium', '프리미엄 무제한 (Premium Unlimited)', '데이터와 통화 걱정 없는 완전 무제한 요금제', 65000, '무제한', '무제한', NOW(), NOW()),
('plan_tourist', '투어리스트 7일 (Tourist 7 Days)', '단기 여행객을 위한 데이터 중심 요금제', 15000, '3GB/일', '0분', NOW(), NOW()),
('plan_budget', '알뜰 데이터 10GB (Budget Data)', '통화는 적게, 데이터는 넉넉하게', 45000, '10GB', '30분', NOW(), NOW());
"

echo "🎉 All Done! Environment is ready."
echo "Flight: http://localhost:39810"
echo "SNS: http://localhost:39820"
echo "Telecom: http://localhost:39830"

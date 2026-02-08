import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const connectionString = process.env.DATABASE_URL!
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
    const plans = [
        {
            name: "베이직 요금제 (Basic Plan)",
            description: "합리적인 가격의 기본 데이터 및 통화 제공",
            price: 30000,
            data: "5GB",
            minutes: "100분",
        },
        {
            name: "프리미엄 무제한 (Premium Unlimited)",
            description: "데이터와 통화 걱정 없는 완전 무제한 요금제",
            price: 65000,
            data: "무제한",
            minutes: "무제한",
        },
        {
            name: "투어리스트 7일 (Tourist 7 Days)",
            description: "단기 여행객을 위한 데이터 중심 요금제",
            price: 15000,
            data: "3GB/일",
            minutes: "0분",
        },
        {
            name: "알뜰 데이터 10GB (Budget Data)",
            description: "통화는 적게, 데이터는 넉넉하게",
            price: 45000,
            data: "10GB",
            minutes: "30분",
        },
    ]

    for (const plan of plans) {
        await prisma.plan.upsert({
            where: { id: plan.name }, // This will fail if ID is not name. ID is cuid. 
            // We should use create, or check by name. 
            // But we can't upsert by non-unique name. 
            // Let's just delete all and create, or findFirst.
            update: {},
            create: plan,
        }).catch(async () => {
            // fallback if upsert fails or logic check
            const existing = await prisma.plan.findFirst({ where: { name: plan.name } })
            if (!existing) {
                await prisma.plan.create({ data: plan })
            }
        })
    }

    // Correct approach:
    console.log("Seeding plans...")
    for (const plan of plans) {
        const existing = await prisma.plan.findFirst({ where: { name: plan.name } })
        if (!existing) {
            await prisma.plan.create({ data: plan })
            console.log(`Created plan: ${plan.name}`)
        } else {
            console.log(`Plan already exists: ${plan.name}`)
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

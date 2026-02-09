import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Seeding Flight database...')
    // Add your seed data here
    // Example:
    // await prisma.user.create({
    //   data: {
    //     email: 'test@example.com',
    //     name: 'Test User',
    //   },
    // })
    console.log('Flight database seeded.')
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

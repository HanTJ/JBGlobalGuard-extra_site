"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function subscribeToPlan(planId: string, prevState: any, formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "로그인이 필요합니다." }
    }

    const plan = await prisma.plan.findUnique({
        where: { id: planId },
    })

    if (!plan) {
        return { error: "존재하지 않는 요금제입니다." }
    }

    // Check for existing active subscription
    const existingSub = await prisma.subscription.findFirst({
        where: {
            userId: session.user.id,
            status: "ACTIVE",
        },
    })

    if (existingSub) {
        return { error: "이미 사용 중인 요금제가 있습니다." }
    }

    try {
        // Transaction to create subscription and payment
        await prisma.$transaction(async (tx) => {
            const sub = await tx.subscription.create({
                data: {
                    userId: session.user.id,
                    planId: plan.id,
                    status: "ACTIVE",
                    nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days later
                },
            })

            await tx.payment.create({
                data: {
                    subscriptionId: sub.id,
                    amount: plan.price,
                    status: "COMPLETED",
                },
            })
        })

        revalidatePath("/dashboard")
        revalidatePath("/plans")
    } catch (error) {
        console.error("Subscription error:", error)
        return { error: "가입 처리 중 오류가 발생했습니다." }
    }

    redirect("/dashboard")
}

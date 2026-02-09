"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function payBill(subscriptionId: string, amount: number) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "로그인이 필요합니다." }
    }

    try {
        await prisma.payment.create({
            data: {
                subscriptionId: subscriptionId,
                amount: amount,
                status: "COMPLETED",
            },
        })

        // Update successful
        revalidatePath("/billing")
        return { success: true }
    } catch (error) {
        console.error("Payment error:", error)
        return { error: "결제 처리 중 오류가 발생했습니다." }
    }
}

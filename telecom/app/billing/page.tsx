import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import PayButton from "@/components/pay-button"

export default async function BillingPage() {
    const session = await auth()
    if (!session?.user?.id) {
        redirect("/api/auth/signin")
    }

    const subscription = await prisma.subscription.findFirst({
        where: {
            userId: session.user.id,
            status: "ACTIVE",
        },
        include: {
            plan: true,
            payments: {
                orderBy: {
                    paidAt: "desc",
                },
                take: 1,
            },
        },
    })

    if (!subscription) {
        return (
            <div className="container mx-auto p-6">
                <h1 className="text-2xl font-bold mb-6">청구서 및 납부</h1>
                <p>사용 중인 요금제가 없습니다.</p>
            </div>
        )
    }

    // Determine payment status
    const lastPayment = subscription.payments[0]
    const now = new Date()
    const isPaidThisMonth = lastPayment &&
        lastPayment.paidAt.getMonth() === now.getMonth() &&
        lastPayment.paidAt.getFullYear() === now.getFullYear()

    return (
        <div className="container mx-auto p-6 max-w-2xl">
            <h1 className="text-2xl font-bold mb-6">청구서 및 납부</h1>

            <div className="bg-white shadow-md rounded-lg p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">내 요금제 정보</h2>
                <div className="space-y-2">
                    <p><span className="font-medium">요금제:</span> {subscription.plan.name}</p>
                    <p><span className="font-medium">기본료:</span> {subscription.plan.price.toLocaleString()}원</p>
                    <p><span className="font-medium">데이터:</span> {subscription.plan.data}</p>
                    <p><span className="font-medium">통화:</span> {subscription.plan.minutes}</p>
                </div>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">이번 달 요금 납부</h2>
                {isPaidThisMonth ? (
                    <div className="text-green-600 font-medium p-4 bg-green-50 rounded-md">
                        이번 달 요금 납부가 완료되었습니다. ({lastPayment.paidAt.toLocaleDateString()})
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-md">
                            <span className="font-medium">청구 금액</span>
                            <span className="text-xl font-bold text-red-600">{subscription.plan.price.toLocaleString()}원</span>
                        </div>
                        <PayButton subscriptionId={subscription.id} amount={subscription.plan.price} />
                    </div>
                )}
            </div>
        </div>
    )
}

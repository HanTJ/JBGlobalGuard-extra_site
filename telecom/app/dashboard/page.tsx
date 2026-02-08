import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { redirect } from "next/navigation"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
    const session = await auth()
    if (!session?.user) {
        redirect("/auth/login")
    }

    const subscription = await prisma.subscription.findFirst({
        where: {
            userId: session.user.id,
            status: "ACTIVE",
        },
        include: {
            plan: true,
            payments: {
                orderBy: { paidAt: "desc" },
                take: 5,
            },
        },
    })

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                {session.user.name}님의 대시보드
            </h1>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Active Sub */}
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>이용 중인 요금제</CardTitle>
                        <CardDescription>현재 사용하고 있는 서비스입니다.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {subscription ? (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-indigo-600">{subscription.plan.name}</h3>
                                    <p className="text-slate-500">{subscription.plan.data} / {subscription.plan.minutes}</p>
                                </div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                    <p>상태: <span className="font-semibold text-green-600">이용 중 (Active)</span></p>
                                    <p>다음 결제일: {format(subscription.nextBillingDate, "yyyy년 MM월 dd일", { locale: ko })}</p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-slate-500 mb-4">현재 이용 중인 요금제가 없습니다.</p>
                                <Link href="/plans">
                                    <Button>요금제 보러가기</Button>
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Payment History */}
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>최근 납부 내역</CardTitle>
                        <CardDescription>최근 5건의 결제 내역입니다.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {subscription && subscription.payments.length > 0 ? (
                            <ul className="space-y-4">
                                {subscription.payments.map((payment) => (
                                    <li key={payment.id} className="flex justify-between items-center border-b pb-2 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium">{format(payment.paidAt, "PPP p", { locale: ko })}</p>
                                            <p className="text-xs text-slate-500">{payment.status}</p>
                                        </div>
                                        <span className="font-bold text-slate-700 dark:text-slate-300">
                                            {payment.amount.toLocaleString()}원
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-500 text-center py-8">결제 내역이 없습니다.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

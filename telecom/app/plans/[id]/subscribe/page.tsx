import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"
import SubscribeForm from "./subscribe-form"

export default async function SubscribePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const plan = await prisma.plan.findUnique({
        where: { id },
    })

    if (!plan) {
        notFound()
    }

    return (
        <div className="flex items-center justify-center py-12">
            <Card className="w-full max-w-lg border-2 border-indigo-100 shadow-2xl dark:border-indigo-900">
                <CardHeader className="text-center space-y-2">
                    <CardTitle className="text-2xl font-bold">요금제 가입 확인</CardTitle>
                    <CardDescription>
                        선택하신 요금제 정보를 확인해주세요.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="bg-slate-50 p-6 rounded-lg dark:bg-slate-900">
                        <h3 className="text-lg font-semibold text-indigo-700 dark:text-indigo-400 mb-2">{plan.name}</h3>
                        <div className="flex justify-between items-end border-b pb-4 mb-4 border-slate-200 dark:border-slate-700">
                            <span className="text-slate-600 dark:text-slate-400">월 납부 금액</span>
                            <span className="text-2xl font-bold">{plan.price.toLocaleString()}원</span>
                        </div>
                        <ul className="space-y-2 text-sm">
                            <li className="flex justify-between">
                                <span>기본 데이터</span>
                                <span className="font-medium">{plan.data}</span>
                            </li>
                            <li className="flex justify-between">
                                <span>음성 통화</span>
                                <span className="font-medium">{plan.minutes}</span>
                            </li>
                        </ul>
                    </div>
                    <p className="text-xs text-center text-slate-500">
                        가입 버튼을 누르면 즉시 결제 처리되며 서비스가 시작됩니다.<br />
                        (테스트 환경: 실제 결제는 이루어지지 않습니다)
                    </p>
                </CardContent>
                <SubscribeForm planId={plan.id} />
            </Card>
        </div>
    )
}

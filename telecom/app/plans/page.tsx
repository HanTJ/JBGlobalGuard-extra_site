import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Check } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function PlansPage() {
    const plans = await prisma.plan.findMany({
        orderBy: { price: "asc" },
    })

    return (
        <div className="space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
                    나에게 맞는 요금제 찾기
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    합리적인 가격의 베이직 요금제부터 데이터 걱정 없는 무제한 요금제까지,<br />
                    JBTelecom이 준비한 최고의 통신 경험을 만나보세요.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {plans.map((plan) => (
                    <Card key={plan.id} className="flex flex-col border-slate-200 shadow-lg hover:shadow-xl transition-shadow dark:bg-slate-800 dark:border-slate-700">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold text-indigo-700 dark:text-indigo-400">
                                {plan.name}
                            </CardTitle>
                            <CardDescription className="text-sm">
                                {plan.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <div className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                                {plan.price.toLocaleString()}원
                                <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/월</span>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-500" />
                                    데이터: {plan.data}
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-green-500" />
                                    음성: {plan.minutes}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/plans/${plan.id}/subscribe`} className="w-full">
                                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md">
                                    가입하기
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}

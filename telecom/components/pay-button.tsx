"use client"

import { useTransition } from "react"
import { payBill } from "@/actions/billing"

export default function PayButton({ subscriptionId, amount }: { subscriptionId: string, amount: number }) {
    const [isPending, startTransition] = useTransition()

    const handlePay = () => {
        if (confirm(`${amount.toLocaleString()}원을 납부하시겠습니까?`)) {
            startTransition(async () => {
                const result = await payBill(subscriptionId, amount)
                if (result.success) {
                    alert("납부가 완료되었습니다.")
                } else {
                    alert(result.error)
                }
            })
        }
    }

    return (
        <button
            onClick={handlePay}
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
            {isPending ? "처리 중..." : "납부하기"}
        </button>
    )
}

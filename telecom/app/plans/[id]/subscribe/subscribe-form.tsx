"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { CardFooter } from "@/components/ui/card"
import { subscribeToPlan } from "@/actions/plans"

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <Button size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700" type="submit" disabled={pending}>
            {pending ? "처리 중..." : "구독하기"}
        </Button>
        </Button >
    )
}

export default function SubscribeForm({ planId }: { planId: string }) {
    const [state, formAction] = useActionState(subscribeToPlan.bind(null, planId), null)

    return (
        <CardFooter>
            <form action={formAction} className="w-full">
                {state?.error && (
                    <div className="text-red-500 mb-2 text-sm text-center">
                        {state.error}
                    </div>
                )}
                <SubmitButton />
            </form>
        </CardFooter>
    )
}

"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { register } from "@/actions/auth"

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <Button className="w-full bg-indigo-600 hover:bg-indigo-700" type="submit" disabled={pending}>
            {pending ? "가입 중..." : "회원가입"}
        </Button>
    )
}

export default function RegisterPage() {
    const [errorMessage, dispatch] = useActionState(register, undefined)

    return (
        <Card className="border-none bg-white/95 shadow-2xl backdrop-blur-sm dark:bg-slate-950/90">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center text-indigo-900 dark:text-indigo-100">
                    JBTelecom 가입하기
                </CardTitle>
                <CardDescription className="text-center">
                    새로운 계정을 생성하여 서비스를 이용하세요.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={dispatch} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">이름</Label>
                        <Input id="name" name="name" placeholder="홍길동" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">이메일</Label>
                        <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">비밀번호</Label>
                        <Input id="password" name="password" type="password" required minLength={6} />
                    </div>
                    {errorMessage && (
                        <div className="text-sm font-medium text-red-500 animate-in fade-in slide-in-from-top-1">
                            {errorMessage}
                        </div>
                    )}
                    <SubmitButton />
                </form>
            </CardContent>
            <CardFooter className="justify-center">
                <div className="text-sm text-muted-foreground">
                    이미 계정이 있으신가요?{" "}
                    <Link href="/auth/login" className="text-indigo-600 font-semibold hover:underline dark:text-indigo-400">
                        로그인
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}

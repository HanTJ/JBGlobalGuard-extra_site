"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { authenticate } from "@/actions/auth"

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <Button className="w-full bg-indigo-600 hover:bg-indigo-700" type="submit" disabled={pending}>
            {pending ? "로그인 중..." : "로그인"}
        </Button>
    )
}

export default function LoginPage() {
    const [errorMessage, dispatch] = useActionState(authenticate, undefined)

    return (
        <Card className="border-none bg-white/95 shadow-2xl backdrop-blur-sm dark:bg-slate-950/90">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center text-indigo-900 dark:text-indigo-100">
                    JBTelecom 로그인
                </CardTitle>
                <CardDescription className="text-center">
                    이메일과 비밀번호를 입력하세요.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={dispatch} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">이메일</Label>
                        <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">비밀번호</Label>
                        <Input id="password" name="password" type="password" required />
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
                    계정이 없으신가요?{" "}
                    <Link href="/auth/register" className="text-indigo-600 font-semibold hover:underline dark:text-indigo-400">
                        회원가입
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}

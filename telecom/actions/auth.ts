"use server"

import { z } from "zod"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

const RegisterSchema = z.object({
    name: z.string().min(2, "이름은 2글자 이상이어야 합니다."),
    email: z.string().email("유효한 이메일 주소를 입력해주세요."),
    password: z.string().min(6, "비밀번호는 6자 이상이어야 합니다."),
})

export async function register(prevState: string | undefined, formData: FormData) {
    const validatedFields = RegisterSchema.safeParse(Object.fromEntries(formData.entries()))

    if (!validatedFields.success) {
        return "입력값이 올바르지 않습니다."
    }

    const { email, password, name } = validatedFields.data

    try {
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return "이미 존재하는 이메일입니다."
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        })

        // Auto login not easily possible with server actions credentials provider without redirect/revalidate dance, 
        // but we can just redirect to login or try signIn.
        // signIn in server action usually redirects.
    } catch (error) {
        console.error("Registration error:", error)
        return "회원가입 중 오류가 발생했습니다."
    }

    // Successful registration
    // We can try to sign them in immediately
    try {
        await signIn("credentials", { email, password, redirect: false })
    } catch (error) {
        if (error instanceof AuthError) {
            return "회원가입은 성공했으나 로그인에 실패했습니다."
        }
        throw error // redirect throws error
    }
}

export async function authenticate(prevState: string | undefined, formData: FormData) {
    try {
        await signIn('credentials', {
            ...Object.fromEntries(formData),
            redirectTo: '/dashboard',
        })
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return '이메일 또는 비밀번호가 올바르지 않습니다.'
                default:
                    return '로그인 중 오류가 발생했습니다.'
            }
        }
        throw error
    }
}

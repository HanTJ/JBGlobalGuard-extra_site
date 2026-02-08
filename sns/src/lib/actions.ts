'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        // If you need to redirect to the callback URL after login, pass redirectTo.
        // However, signIn with 'credentials' and redirect:true (default) throws a Redirect error which is handled by Next.js.
        // If we want to return the error state, we should catch it.
        await signIn('credentials', { ...Object.fromEntries(formData), redirectTo: '/' });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return '자격 증명이 올바르지 않습니다.';
                default:
                    return '문제가 발생했습니다.';
            }
        }
        throw error;
    }
}

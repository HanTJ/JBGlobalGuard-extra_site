import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/app/utils/auth';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const hashed = hashPassword(password);
        if (hashed !== user.password) {
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Set cookie
        // Note: in a real app, use a secure JWT or session token.
        // For this demo, we'll store the userId in a signed way or just simple for now (insecure but functional for demo)
        // Actually, let's just valid plaintext userId for simplicity as requested "create site" but let's try to be slightly better.
        // We will just set 'userId' cookie.

        (await cookies()).set('userId', user.id, {
            httpOnly: true,
            secure: false, // process.env.NODE_ENV === 'production', -> Disabled for IP testing
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        return NextResponse.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

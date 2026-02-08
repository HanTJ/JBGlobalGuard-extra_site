import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { z } from 'zod';

const postSchema = z.object({
    content: z.string().min(1).max(280),
});

export async function POST(request: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return NextResponse.json({ error: '인증되지 않음' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { content } = postSchema.parse(body);

        const post = await prisma.post.create({
            data: {
                content,
                authorId: session.user.id,
            },
        });

        return NextResponse.json(post);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json(
            { error: '내부 서버 오류' },
            { status: 500 }
        );
    }
}

export async function GET(request: Request) {
    try {
        const posts = await prisma.post.findMany({
            include: {
                author: {
                    select: {
                        name: true,
                        email: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json(
            { error: '내부 서버 오류' },
            { status: 500 }
        );
    }
}

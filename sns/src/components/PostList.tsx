import { prisma } from '@/lib/prisma';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

async function getPosts() {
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
        return posts;
    } catch (error) {
        console.error('Failed to fetch posts:', error);
        return [];
    }
}

export default async function PostList() {
    const posts = await getPosts();

    if (posts.length === 0) {
        return (
            <div className="text-center text-gray-500 py-10 dark:text-gray-400">
                아직 게시글이 없습니다. 첫 번째 글을 작성해보세요!
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {posts.map((post) => (
                <div key={post.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <div className="flex items-center mb-2">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-800 font-bold mr-3">
                            {post.author.name ? post.author.name[0].toUpperCase() : post.author.email[0].toUpperCase()}
                        </div>
                        <div>
                            <div className="font-bold text-gray-900 dark:text-gray-100">
                                {post.author.name || post.author.email.split('@')[0]}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: ko })}
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap pl-13 ml-12">
                        {post.content}
                    </p>
                </div>
            ))}
        </div>
    );
}

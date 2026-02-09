import { prisma } from '@/lib/prisma';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

import Link from 'next/link';

const POSTS_PER_PAGE = 10;

import { unstable_noStore as noStore } from 'next/cache';

async function getPosts(page: number) {
    noStore();
    try {
        const skip = (page - 1) * POSTS_PER_PAGE;
        const [posts, totalCount] = await Promise.all([
            prisma.post.findMany({
                skip,
                take: POSTS_PER_PAGE,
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
            }),
            prisma.post.count(),
        ]);
        return { posts, totalCount };
    } catch (error) {
        console.error('Failed to fetch posts:', error);
        return { posts: [], totalCount: 0 };
    }
}

export default async function PostList({ page = 1 }: { page?: number }) {
    console.log('PostList page prop:', page);
    const { posts, totalCount } = await getPosts(page);
    console.log('Fetched posts count:', posts.length, 'Total posts:', totalCount);
    const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);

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

            <div className="flex justify-between items-center mt-6 pt-4 border-t dark:border-gray-700">
                {page > 1 ? (
                    <Link
                        href={`/?page=${page - 1}`}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700"
                    >
                        이전
                    </Link>
                ) : (
                    <button
                        disabled
                        className="px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-400 bg-gray-50 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700"
                    >
                        이전
                    </button>
                )}

                <span className="text-sm text-gray-700 dark:text-gray-300">
                    {page} / {totalPages || 1} 페이지
                </span>

                {page < totalPages ? (
                    <Link
                        href={`/?page=${page + 1}`}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700"
                    >
                        다음
                    </Link>
                ) : (
                    <button
                        disabled
                        className="px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-400 bg-gray-50 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700"
                    >
                        다음
                    </button>
                )}
            </div>
        </div>
    );
}

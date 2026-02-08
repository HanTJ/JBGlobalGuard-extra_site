'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PostForm() {
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;

        setIsSubmitting(true);
        try {
            const res = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ content }),
            });

            if (res.ok) {
                setContent('');
                router.refresh(); // Refresh server components
            } else {
                console.error('Failed to create post');
            }
        } catch (error) {
            console.error('Error creating post:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <textarea
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 resize-none"
                rows={3}
                placeholder="무슨 일이 일어나고 있나요?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={280}
            />
            <div className="flex justify-between items-center mt-2">
                <span className="text-gray-500 text-sm dark:text-gray-400">
                    {content.length}/280
                </span>
                <button
                    type="submit"
                    disabled={!content.trim() || isSubmitting}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? '게시 중...' : '게시하기'}
                </button>
            </div>
        </form>
    );
}

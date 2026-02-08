'use client';

// useActionState is available in React 19. Use useFormState from react-dom if on older versions, but here we assume React 19.
import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

export default function LoginForm() {
    const [errorMessage, dispatch, isPending] = useActionState(
        authenticate,
        undefined,
    );

    return (
        <form action={dispatch} className="space-y-4">
            <div>
                <label
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    htmlFor="email"
                >
                    이메일
                </label>
                <input
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 p-2 border"
                    id="email"
                    type="email"
                    name="email"
                    placeholder="user@example.com"
                    required
                />
            </div>
            <div>
                <label
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    htmlFor="password"
                >
                    비밀번호
                </label>
                <input
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 p-2 border"
                    id="password"
                    type="password"
                    name="password"
                    placeholder="******"
                    required
                    minLength={6}
                />
            </div>
            <div
                className="flex h-8 items-end space-x-1"
                aria-live="polite"
                aria-atomic="true"
            >
                {errorMessage && (
                    <p className="text-sm text-red-500">{errorMessage}</p>
                )}
            </div>
            <div>
                <button
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                    type="submit"
                    disabled={isPending}
                >
                    {isPending ? '로그인 중...' : '로그인'}
                </button>
            </div>
        </form>
    );
}

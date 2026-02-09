import { auth, signOut } from "@/auth";
import PostForm from "@/components/PostForm";
import PostList from "@/components/PostList";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function Home(props: {
  searchParams?: Promise<{
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams?.page) || 1;
  const session = await auth();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 shadow sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">JBTwitter</h1>
              </div>
            </div>
            <div className="flex items-center">
              {session ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:block">
                    {session.user?.name || session.user?.email || 'User'}
                  </span>
                  <form
                    action={async () => {
                      'use server';
                      await signOut({ redirectTo: '/login' });
                    }}
                  >
                    <button className="text-sm font-medium text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                      로그아웃
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-x-4 text-sm font-medium">
                  <Link href="/login" className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">로그인</Link>
                  <Link href="/register" className="px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">회원가입</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {session ? (
          <PostForm />
        ) : (
          <div className="mb-8 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">대화에 참여하세요</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">지금 전 세계 사람들과 연결되세요.</p>
            <div className="flex justify-center gap-4">
              <Link href="/register" className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition shadow-sm">
                계정 만들기
              </Link>
              <Link href="/login" className="px-6 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition shadow-sm dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-750">
                로그인
              </Link>
            </div>
          </div>
        )}
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 px-2">최신 글</h3>
        <PostList page={page} />
      </main>
    </div>
  );
}

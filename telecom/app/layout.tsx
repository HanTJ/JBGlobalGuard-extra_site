import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Link from "next/link"
import { auth, signOut } from "@/lib/auth"
import { Button } from "@/components/ui/button"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "JBTelecom - 외국인을 위한 통신 서비스",
  description: "쉽고 빠른 통신 가입, 요금제 관리",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await auth()

  return (
    <html lang="ko">
      <body className={`${inter.className} min-h-screen bg-slate-50 dark:bg-slate-900`}>
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-950/80">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                  JBTelecom
                </span>
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-200">
                <Link href="/plans" className="hover:text-indigo-600 transition-colors">요금제</Link>
                {session && (
                  <>
                    <Link href="/billing" className="hover:text-indigo-600 transition-colors">요금 납부</Link>
                    <Link href="/dashboard" className="hover:text-indigo-600 transition-colors">내 정보</Link>
                  </>
                )}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              {session ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 hidden sm:block">
                    {session.user?.name}님 환영합니다
                  </span>
                  <form
                    action={async () => {
                      "use server"
                      await signOut()
                    }}
                  >
                    <Button variant="outline" size="sm">로그아웃</Button>
                  </form>
                </div>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button variant="ghost" size="sm">로그인</Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">회원가입</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="container mx-auto py-8 px-4">
          {children}
        </main>
      </body>
    </html>
  )
}

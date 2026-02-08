import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center space-y-12 py-20">
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Global Connection,<br />
          Local Comfort
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          외국인을 위한 가장 쉽고 빠른 한국 통신 서비스. <br />
          복잡한 절차 없이, 온라인으로 간편하게 시작하세요.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/plans">
            <Button size="lg" className="h-12 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 dark:shadow-none">
              요금제 살펴보기
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-2">
              지금 가입하기
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl px-4 mt-12">
        <div className="p-8 rounded-2xl bg-white shadow-xl dark:bg-slate-800">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-bold mb-2">초고속 개통</h3>
          <p className="text-slate-500">신청 즉시 개통되는 빠른 서비스를 경험해보세요.</p>
        </div>
        <div className="p-8 rounded-2xl bg-white shadow-xl dark:bg-slate-800">
          <div className="text-4xl mb-4">🌏</div>
          <h3 className="text-xl font-bold mb-2">다국어 지원</h3>
          <p className="text-slate-500">언어 장벽 없이 내국인처럼 편리하게 이용하세요.</p>
        </div>
        <div className="p-8 rounded-2xl bg-white shadow-xl dark:bg-slate-800">
          <div className="text-4xl mb-4">💳</div>
          <h3 className="text-xl font-bold mb-2">간편한 결제</h3>
          <p className="text-slate-500">복잡한 인증 없이 카드로 쉽게 납부하세요.</p>
        </div>
      </div>
    </div>
  )
}

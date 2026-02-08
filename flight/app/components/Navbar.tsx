'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const pathname = usePathname();
    const [user, setUser] = useState<{ name: string } | null>(null);

    useEffect(() => {
        fetch('/api/auth/me')
            .then((res) => res.json())
            .then((data) => setUser(data.user));
    }, [pathname]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/login';
    };

    return (
        <nav className="bg-slate-900 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold tracking-tight hover:text-sky-400 transition">
                    JB항공
                </Link>
                <div className="flex gap-6 items-center">
                    <Link href="/" className={`hover:text-sky-400 transition ${pathname === '/' ? 'text-sky-400' : ''}`}>
                        홈
                    </Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" className={`hover:text-sky-400 transition ${pathname === '/dashboard' ? 'text-sky-400' : ''}`}>
                                예약 조회
                            </Link>
                            <div className="flex items-center gap-4 ml-4">
                                <span className="text-sm text-slate-300">안녕하세요, {user.name}님</span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm font-semibold transition"
                                >
                                    로그아웃
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={`hover:text-sky-400 transition ${pathname === '/login' ? 'text-sky-400' : ''}`}>
                                로그인
                            </Link>
                            <Link
                                href="/register"
                                className="bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded text-sm font-semibold transition"
                            >
                                회원가입
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

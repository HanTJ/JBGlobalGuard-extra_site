'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const ALL_MOCK_FLIGHTS = [
    { id: '1', destination: '프랑스 파리', price: 450, date: '2024-05-15', origin: '서울/인천' },
    { id: '2', destination: '일본 도쿄', price: 850, date: '2024-06-10', origin: '서울/김포' },
    { id: '3', destination: '미국 뉴욕', price: 320, date: '2024-04-20', origin: '서울/인천' },
    { id: '4', destination: '대한민국 서울', price: 150, date: '2024-04-05', origin: '제주' },
    { id: '5', destination: '영국 런던', price: 500, date: '2024-05-22', origin: '서울/인천' },
    { id: '6', destination: '대한민국 제주', price: 89, date: '2024-04-12', origin: '서울/김포' },
    { id: '7', destination: '베트남 다낭', price: 250, date: '2024-07-01', origin: '서울/인천' },
    { id: '8', destination: '태국 방콕', price: 300, date: '2024-08-15', origin: '서울/인천' },
];

export default function SearchPage() {
    const router = useRouter();
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const [results, setResults] = useState<typeof ALL_MOCK_FLIGHTS>([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [bookingId, setBookingId] = useState<string | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearched(true);
        // Simple filter logic
        const filtered = ALL_MOCK_FLIGHTS.filter(f => {
            const matchDest = destination ? f.destination.includes(destination) : true;
            const matchOrigin = origin ? f.origin.includes(origin) : true;
            // Date match logic (loose for demo)
            const matchDate = date ? f.date === date : true;
            return matchDest && matchOrigin && matchDate;
        });
        setResults(filtered);
    };

    const handleBook = async (flight: typeof ALL_MOCK_FLIGHTS[0]) => {
        if (!confirm(`${flight.destination}행 항공권을 예매하시겠습니까?`)) return;

        setLoading(true);
        setBookingId(flight.id);

        await new Promise(r => setTimeout(r, 1000));

        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                destination: flight.destination,
                date: flight.date,
                price: flight.price,
                type: 'ONEWAY'
            })
        });

        if (res.ok) {
            alert('예약이 완료되었습니다!');
            router.push('/dashboard');
        } else {
            if (res.status === 401) {
                alert('로그인이 필요합니다.');
                router.push('/login');
            } else {
                alert('예약 실패. 다시 시도해주세요.');
            }
        }
        setLoading(false);
        setBookingId(null);
    };

    return (
        <div className="container mx-auto p-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">항공권 검색</h1>
                <Link href="/" className="text-sky-600 hover:underline">홈으로 돌아가기</Link>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg mb-10 border border-slate-100">
                <form onSubmit={handleSearch} className="grid gap-4 md:grid-cols-4 items-end">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">출발지</label>
                        <input
                            type="text"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            placeholder="예: 서울/인천"
                            className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">도착지</label>
                        <input
                            type="text"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="예: 도쿄"
                            className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">가는 날</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-md"
                    >
                        검색하기
                    </button>
                </form>
            </div>

            {searched && (
                <div>
                    <h2 className="text-xl font-bold mb-6 text-slate-800">검색 결과 ({results.length}건)</h2>
                    {results.length > 0 ? (
                        <div className="space-y-4">
                            {results.map((flight) => (
                                <div key={flight.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center hover:shadow-md transition">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="text-lg font-bold text-slate-800">{flight.origin}</span>
                                            <span className="text-slate-400">✈️</span>
                                            <span className="text-lg font-bold text-slate-800">{flight.destination}</span>
                                        </div>
                                        <div className="text-sm text-slate-500">
                                            {new Date(flight.date).toLocaleDateString()} | 직항
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-sky-600 mb-2">${flight.price}</div>
                                        <button
                                            onClick={() => handleBook(flight)}
                                            disabled={loading && bookingId === flight.id}
                                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-6 rounded-lg transition disabled:bg-slate-400"
                                        >
                                            {loading && bookingId === flight.id ? '처리중...' : '예약하기'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                            <p className="text-slate-500">검색 조건에 맞는 항공권이 없습니다.</p>
                            <p className="text-sm text-slate-400 mt-2">다른 날짜나 여행지로 검색해보세요.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const MOCK_FLIGHTS = [
  { id: '1', destination: '프랑스 파리', price: 450, date: '2024-05-15' },
  { id: '2', destination: '일본 도쿄', price: 850, date: '2024-06-10' },
  { id: '3', destination: '미국 뉴욕', price: 320, date: '2024-04-20' },
  { id: '4', destination: '대한민국 서울', price: 150, date: '2024-04-05' }, // Domestic or close
  { id: '5', destination: '영국 런던', price: 500, date: '2024-05-22' },
  { id: '6', destination: '대한민국 제주', price: 89, date: '2024-04-12' },
];

export default function Home() {
  const router = useRouter();
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleBook = async (flight: typeof MOCK_FLIGHTS[0]) => {
    if (!confirm(`${flight.destination}행 항공권을 예매하시겠습니까?`)) return;

    setLoading(true);
    setSelectedFlight(flight.id);
    // Simulate payment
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
    setSelectedFlight(null);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white py-20 px-8">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6 animate-fade-in-up">
            JB항공과 함께 비상하세요
          </h1>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            최상의 서비스와 안전한 비행으로 고객님의 여행을 특별하게 만들어 드립니다.
          </p>
          <button
            className="bg-white text-sky-600 hover:bg-sky-50 font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105"
            onClick={() => router.push('/search')}
          >
            항공권 검색하기
          </button>
        </div>
      </div>

      {/* Flight List */}
      <div id="flights" className="container mx-auto p-8 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center text-slate-800">추천 여행지</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_FLIGHTS.map((flight) => (
            <div key={flight.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-48 bg-slate-200 relative overflow-hidden">
                {/* Mock Image Gradient Placeholder */}
                <div className={`absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-400 group-hover:scale-110 transition duration-700`} />
                <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/60 to-transparent w-full">
                  <h3 className="text-white text-xl font-bold">{flight.destination}</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-slate-500 text-sm">편도</div>
                  <div className="text-2xl font-bold text-sky-600">${flight.price}</div>
                </div>
                <div className="flex justify-between items-center text-sm text-slate-600 mb-6">
                  <span className="flex items-center gap-1">
                    📅 {new Date(flight.date).toLocaleDateString()}
                  </span>
                  <span>직항</span>
                </div>
                <button
                  onClick={() => handleBook(flight)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition flex justify-center items-center gap-2"
                  disabled={loading && selectedFlight === flight.id}
                >
                  {loading && selectedFlight === flight.id ? '처리중...' : '예약하기'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

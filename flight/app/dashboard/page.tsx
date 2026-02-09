'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Ticket {
    ticket_id: string;
    destination: string;
    booking_date: string;
    status: 'BOOKED' | 'CANCELLED';
    price: number;
    ticket_type: string;
}

export default function Dashboard() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/bookings')
            .then((res) => {
                if (res.status === 401) {
                    window.location.href = '/login';
                    return { tickets: [] };
                }
                return res.json();
            })
            .then((data) => {
                if (data.tickets) setTickets(data.tickets);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleCancel = async (id: string) => {
        const res = await fetch(`/api/bookings/${id}`, { method: 'PATCH' });
        if (res.ok) {
            setTickets(tickets.map(t => t.ticket_id === id ? { ...t, status: 'CANCELLED' } : t));
            setConfirmCancelId(null);
        } else {
            alert('예약 취소에 실패했습니다.');
        }
    };

    if (loading) return <div className="p-8 text-center">항공권을 불러오는 중...</div>;

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-8 text-slate-800">나의 예약 관리</h1>
            {tickets.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-200">
                    <p className="text-xl text-slate-600 mb-4">예약된 항공편이 없습니다.</p>
                    <Link href="/" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-full transition shadow-lg hover:shadow-xl">
                        항공권 예매
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {tickets.map((ticket) => (
                        <div key={ticket.ticket_id} className={`bg-white rounded-xl shadow-md border overflow-hidden transition hover:shadow-lg ${ticket.status === 'CANCELLED' ? 'opacity-70 grayscale' : ''}`}>
                            <div className={`h-2 ${ticket.status === 'BOOKED' ? 'bg-sky-500' : 'bg-red-500'}`} />
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{ticket.ticket_type === 'ONEWAY' ? '편도' : '왕복'}</span>
                                        <h2 className="text-2xl font-bold text-slate-800">{ticket.destination}</h2>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${ticket.status === 'BOOKED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {ticket.status === 'BOOKED' ? '예약됨' : '취소됨'}
                                    </span>
                                </div>

                                <div className="space-y-2 mb-6 text-sm text-slate-600">
                                    <div className="flex justify-between">
                                        <span>날짜</span>
                                        <span className="font-semibold">{new Date(ticket.booking_date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>가격</span>
                                        <span className="font-semibold text-slate-900">${ticket.price.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>티켓 ID</span>
                                        <span className="font-mono text-xs">{ticket.ticket_id.slice(0, 8)}...</span>
                                    </div>
                                </div>

                                {ticket.status === 'BOOKED' && (
                                    confirmCancelId === ticket.ticket_id ? (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleCancel(ticket.ticket_id)}
                                                className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded transition"
                                            >
                                                확인
                                            </button>
                                            <button
                                                onClick={() => setConfirmCancelId(null)}
                                                className="flex-1 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded transition"
                                            >
                                                취소
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setConfirmCancelId(ticket.ticket_id)}
                                            className="w-full py-2 border border-red-200 text-red-600 font-semibold rounded hover:bg-red-50 transition"
                                        >
                                            예약 취소
                                        </button>
                                    )
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

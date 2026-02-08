import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

// GET: List all tickets for current user
export async function GET() {
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const tickets = await prisma.flightTicket.findMany({
            where: { userId },
            orderBy: { booking_date: 'desc' },
        });
        return NextResponse.json({ tickets });
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// POST: Create a new ticket
export async function POST(request: Request) {
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { destination, date, type, price } = await request.json();

        // Basic validation
        if (!destination || !date || !price) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const ticket = await prisma.flightTicket.create({
            data: {
                userId,
                destination,
                booking_date: new Date(date),
                ticket_type: type || 'ONEWAY',
                price: parseFloat(price),
                status: 'BOOKED',
            },
        });

        return NextResponse.json({ message: 'Booking successful', ticket }, { status: 201 });
    } catch (error) {
        console.error('Booking error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

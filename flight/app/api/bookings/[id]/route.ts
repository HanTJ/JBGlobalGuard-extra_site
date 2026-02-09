import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id: ticketId } = await params;
        console.log(`[API] Cancelling ticket: ${ticketId} for user: ${userId}`);

        const ticket = await prisma.flightTicket.findUnique({
            where: { ticket_id: ticketId },
        });

        if (!ticket) {
            console.log(`[API] Ticket not found: ${ticketId}`);
            return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
        }

        if (ticket.userId !== userId) {
            console.log(`[API] Forbidden access to ticket: ${ticketId}`);
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const updatedTicket = await prisma.flightTicket.update({
            where: { ticket_id: ticketId },
            data: { status: 'CANCELLED' },
        });

        console.log(`[API] Ticket cancelled successfully: ${ticketId}`);
        return NextResponse.json({ message: 'Ticket cancelled', ticket: updatedTicket });
    } catch (error) {
        console.error('[API] Cancellation error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

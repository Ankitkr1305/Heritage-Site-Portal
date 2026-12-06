import { NextResponse } from 'next/server';
import { getBookings, updateBookingStatus } from '@/lib/dbService';
export const dynamic = 'force-dynamic';
export async function GET() {
    try {
        const bookings = await getBookings();
        return NextResponse.json({ success: true, count: bookings.length, bookings });
    }
    catch (error) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
// PUT: Admin check-in or status update for a booking
export async function PUT(req) {
    try {
        const { bookingId, status } = await req.json();
        if (!bookingId || !status) {
            return NextResponse.json({ success: false, message: 'Booking ID and status required' }, { status: 400 });
        }
        const result = await updateBookingStatus(bookingId, status);
        return NextResponse.json(result);
    }
    catch (error) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}

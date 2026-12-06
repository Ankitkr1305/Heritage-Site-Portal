import { NextResponse } from 'next/server';
import { getMonuments, updateMonumentAdmin } from '@/lib/dbService';
export const dynamic = 'force-dynamic';
// GET all monuments or single monument for admin
export async function GET() {
    try {
        const { data, isDbConnected } = await getMonuments();
        return NextResponse.json({ success: true, isDbConnected, monuments: data });
    }
    catch (e) {
        return NextResponse.json({ success: false, message: e.message }, { status: 500 });
    }
}
// PUT: Admin updates monument capacity, current visitors, gates, or crowd status
export async function PUT(req) {
    try {
        const body = await req.json();
        const { slug, currentVisitors, crowdStatus, maxCapacity, gates } = body;
        if (!slug) {
            return NextResponse.json({ success: false, message: 'Slug is required' }, { status: 400 });
        }
        const result = await updateMonumentAdmin({ slug, currentVisitors, crowdStatus, maxCapacity, gates });
        return NextResponse.json(result);
    }
    catch (error) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}

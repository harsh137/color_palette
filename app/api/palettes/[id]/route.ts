
import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import CustomPalette from '../../../../models/CustomPalette';

// In Next.js 13+, params is the second argument
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectToDatabase();
        const { id } = await params;

        const palette = await CustomPalette.findOne({ id: id });

        if (!palette) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }

        return NextResponse.json(palette);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

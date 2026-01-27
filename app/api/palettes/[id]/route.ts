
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

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectToDatabase();
        const { id } = await params;

        // Soft delete: Set isDeleted flag instead of removing from database
        // This preserves the palette for users who saved/liked it
        const updated = await CustomPalette.findOneAndUpdate(
            { id: id },
            { isDeleted: true },
            { new: true }
        );

        if (!updated) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

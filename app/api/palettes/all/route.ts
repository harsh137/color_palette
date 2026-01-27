import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongodb';
import CustomPalette from '../../../../models/CustomPalette';

export async function GET() {
    try {
        await dbConnect();

        // Fetch all custom palettes that are not deleted, sorted by creation date (newest first)
        const palettes = await CustomPalette.find({ isDeleted: { $ne: true } })
            .sort({ createdAt: -1 })
            .limit(100); // Limit to 100 most recent palettes

        return NextResponse.json(palettes);
    } catch (error) {
        console.error('Error fetching all custom palettes:', error);
        return NextResponse.json(
            { error: 'Failed to fetch palettes' },
            { status: 500 }
        );
    }
}

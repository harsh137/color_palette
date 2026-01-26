
import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import CustomPalette from '../../../../models/CustomPalette';

export async function GET(req: Request) {
    try {
        await connectToDatabase();

        const { searchParams } = new URL(req.url);
        const idsParam = searchParams.get('ids');

        if (!idsParam) {
            return NextResponse.json([]);
        }

        const ids = idsParam.split(',').filter(Boolean);

        // Find palettes in the list of IDs
        const palettes = await CustomPalette.find({ id: { $in: ids } });

        return NextResponse.json(palettes);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}


import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import CustomPalette from '../../../../models/CustomPalette';

export async function GET(req: Request) {
    try {
        await connectToDatabase();

        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ error: 'Email required' }, { status: 400 });
        }

        // Find palettes created by this user
        // We could also filter by "liked" if we want strictly liked ones, 
        // but user said "custom palette... save in db". Usually "My Palettes" are created by me.
        const palettes = await CustomPalette.find({ creatorId: email });

        return NextResponse.json(palettes);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

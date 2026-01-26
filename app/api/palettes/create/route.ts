
import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import CustomPalette from '../../../../models/CustomPalette';

export async function POST(req: Request) {
    try {
        await connectToDatabase();

        const body = await req.json();
        const { id, colors, creatorId, tags } = body;

        if (!id || !colors || !creatorId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newPalette = await CustomPalette.create({
            id,
            colors,
            creatorId,
            tags: tags || ['Custom'],
            isCustom: true,
            date: new Date().toLocaleDateString()
        });

        // Find User and add to likes
        // Using dynamic import to avoid circular dep issues just in case, or just import top level
        const { default: User } = await import('../../../../models/User');
        await User.findOneAndUpdate(
            { email: creatorId },
            { $addToSet: { likedPalettes: id } }
        );

        return NextResponse.json({ success: true, palette: newPalette }, { status: 201 });
    } catch (error: any) {
        console.error("Error creating palette:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

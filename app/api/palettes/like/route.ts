import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth"; // Correct import path
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user?.email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { paletteId } = await req.json();
        if (!paletteId) {
            return NextResponse.json({ error: "Palette ID required" }, { status: 400 });
        }

        await connectToDatabase();

        const user = await User.findOne({ email: session.user.email });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const isLiked = user.likedPalettes.includes(paletteId);

        if (isLiked) {
            // Unlike
            user.likedPalettes = user.likedPalettes.filter((id: string) => id !== paletteId);
        } else {
            // Like
            user.likedPalettes.push(paletteId);
        }

        await user.save();

        return NextResponse.json({
            success: true,
            liked: !isLiked,
            likedPalettes: user.likedPalettes
        });

    } catch (error) {
        console.error("Error in like API:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

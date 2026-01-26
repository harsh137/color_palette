import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user, account }) {
            if (account?.provider === 'google') {
                try {
                    await connectToDatabase();
                    const existingUser = await User.findOne({ email: user.email });
                    if (!existingUser) {
                        await User.create({
                            name: user.name,
                            email: user.email,
                            image: user.image,
                        });
                    }
                    return true;
                } catch (error) {
                    console.error("Error saving user to DB:", error);
                    return false;
                }
            }
            return true;
        },
        async session({ session }) {
            if (session.user?.email) {
                try {
                    await connectToDatabase();
                    const dbUser = await User.findOne({ email: session.user.email });
                    if (dbUser) {
                        session.user = {
                            ...session.user,
                            //@ts-ignore
                            id: dbUser._id.toString(), // Ensure ID is available
                            //@ts-ignore
                            likedPalettes: dbUser.likedPalettes,
                        };
                    }
                } catch (error) {
                    console.error("Error fetching user session data:", error);
                }
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
};

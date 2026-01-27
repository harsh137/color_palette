import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
            <h1
                className="text-[150px] md:text-[200px] leading-none font-righteous text-transparent"
                style={{
                    backgroundImage: 'radial-gradient(circle at center, #2563eb, #9333ea, #db2777)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                }}
            >
                404
            </h1>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 mt-[-20px]">
                Oops! Color Not Found
            </h2>

            <p className="text-gray-500 max-w-md mb-8">
                It seems the palette you're looking for has faded away.
                Let's get you back to creating stunning colors.
            </p>

            <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1"
            >
                <Home className="w-5 h-5" />
                Back to Home
            </Link>
        </div>
    );
}

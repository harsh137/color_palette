import Link from 'next/link';

export const metadata = {
    title: 'About - Color Palette',
    description: 'Learn more about Color Palette, the ultimate resource for color inspiration.',
};

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    We Love <span className="text-blue-600">Colors</span>.
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Color Palette is an open platform for color inspiration. We help designers, artists, and creators find the perfect color combinations for their next project.
                </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-3xl mx-auto mb-6">
                        🎨
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Hand-Picked</h3>
                    <p className="text-gray-500">
                        Explore thousands of trendy color palettes curated by our community and editors.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-3xl mx-auto mb-6">
                        ✨
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Create & Share</h3>
                    <p className="text-gray-500">
                        Use our palette generator to create your own schemes and share them with the world.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center text-3xl mx-auto mb-6">
                        🚀
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">100% Free</h3>
                    <p className="text-gray-500">
                        All our tools, including the generator and export features, are completely free to use.
                    </p>
                </div>
            </div>

            {/* Content Section */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm mb-16">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Colors have the power to evoke emotions, tell stories, and transform designs. Our mission is to simplify the process of finding and creating beautiful color harmonies. Whether you are designing a website, a brand identity, a painting, or just need some inspiration, Color Palette is here to help.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Who is this for?</h2>
                    <ul className="space-y-3 text-gray-600 mb-8">
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full" />
                            Web & UI/UX Designers
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-pink-500 rounded-full" />
                            Digital Artists & Illustrators
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-yellow-500 rounded-full" />
                            Brand Strategists & Marketers
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full" />
                            Developers looking for ready-to-use aesthetic themes
                        </li>
                    </ul>
                </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Ready to find your colors?</h2>
                <div className="flex justify-center gap-4">
                    <Link
                        href="/"
                        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition shadow-lg hover:shadow-blue-200"
                    >
                        Explore Palettes
                    </Link>
                    <Link
                        href="/create"
                        className="px-8 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition"
                    >
                        Create Palette
                    </Link>
                </div>
            </div>
        </div>
    );
}

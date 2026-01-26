"use client";

import { X } from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';
import { signIn } from 'next-auth/react';

export default function LoginModal() {
    const { showLoginModal, setShowLoginModal } = useAuthContext();

    if (!showLoginModal) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl animate-fade-in-up">

                {/* Close Button */}
                <button
                    onClick={() => setShowLoginModal(false)}
                    className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <X className="w-6 h-6 text-gray-400" />
                </button>

                {/* Content */}
                <div className="text-center mt-2">
                    <div className="w-16 h-16 bg-gradient-to-tr from-blue-400 to-purple-500 rounded-2xl mx-auto mb-6 shadow-lg rotate-3"></div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Sign up to save palettes</h2>
                    <p className="text-gray-500 mb-8">You can save your favorite palettes, organize your collection, and more.</p>

                    <button
                        onClick={() => signIn('google')}
                        className="w-full py-3.5 px-6 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black transition-colors flex items-center justify-center gap-3 mb-4 shadow-xl"
                    >
                        <img src="https://img.icons8.com/color/48/google-logo.png" alt="Google" className="w-5 h-5" />
                        <span>Continue with Google</span>
                    </button>

                    {/* Facebook disabled per request */}

                    <p className="text-xs text-gray-400 mt-6">
                        By continuing, you agree to our Terms of Service.
                    </p>
                </div>
            </div>
        </div>
    );
}

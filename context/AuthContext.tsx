"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

// This context now primarily handles UI state (Modal visibility)
// Authentication state is handled by NextAuth SessionProvider

interface AuthContextType {
    showLoginModal: boolean;
    setShowLoginModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [showLoginModal, setShowLoginModal] = useState(false);

    return (
        <AuthContext.Provider value={{ showLoginModal, setShowLoginModal }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
}

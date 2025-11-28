"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { clsx } from "clsx";

export default function Header() {
    const { user, signInWithGoogle, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/sdg13", label: "Tentang SDG 13" },
        { href: "/leaderboard", label: "Leaderboard" },
    ];

    if (user) {
        navLinks.push(
            { href: "/your-actions", label: "Aksimu" },
            { href: "/edu-lab", label: "Edu & Misi" }
        );
    }

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-green-100">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 text-forest-green font-bold text-xl">
                    <Leaf className="w-6 h-6" />
                    <span>Selamatkan Bumi</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-gray-600 hover:text-forest-green font-medium transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500 hidden lg:inline">Hi, {user.displayName?.split(' ')[0]}</span>
                            <button
                                onClick={logout}
                                className="px-4 py-2 rounded-full border border-forest-green text-forest-green hover:bg-forest-green hover:text-white transition-all text-sm font-medium"
                            >
                                Keluar
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={signInWithGoogle}
                            className="px-4 py-2 rounded-full bg-forest-green text-white hover:bg-green-800 transition-all text-sm font-medium shadow-lg shadow-green-200"
                        >
                            Masuk
                        </button>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-forest-green"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
                    <div className="flex flex-col p-4 gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-700 hover:text-forest-green font-medium"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="h-px bg-gray-100 my-2"></div>
                        {user ? (
                            <button
                                onClick={() => { logout(); setIsMenuOpen(false); }}
                                className="text-left text-red-600 font-medium"
                            >
                                Keluar
                            </button>
                        ) : (
                            <button
                                onClick={() => { signInWithGoogle(); setIsMenuOpen(false); }}
                                className="text-left text-forest-green font-bold"
                            >
                                Masuk
                            </button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}

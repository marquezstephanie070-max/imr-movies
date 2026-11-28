/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Navbar
 *
 * This component creates the static navigation bar for the IMR website.
 * It contains the company name and navigation links.
 * It uses predefined navigation paths as input.
 * Tailwind CSS is used to style and arrange the navigation elements.
 * The output is a responsive navigation bar displayed on the website.
 */

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-slate-950 text-white px-8 py-5">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* Company logo and name */}
                <Link href="/" className="flex items-center gap-3">
                    <span className="bg-red-600 px-3 py-2 rounded-lg font-bold">
                        IMR
                    </span>

                    <span className="text-lg font-semibold">
                        Movie Rentals
                    </span>
                </Link>

                {/* Navigation links */}
                <div className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="hover:text-red-500 transition"
                    >
                        Movies
                    </Link>

                    <Link
                        href="/login"
                        className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg transition"
                    >
                        Login
                    </Link>
                </div>

            </div>
        </nav>
    );
}
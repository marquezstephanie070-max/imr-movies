/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Home Page
 *
 * This program creates the main page of the IMR website.
 * It uses the Navbar, MovieList and Footer components as input.
 * The components are organized into a single page layout.
 * Tailwind CSS controls the spacing, background and positioning.
 * The output is a complete movie listing webpage.
 */

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import MovieList from "@/components/movielist";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">

            {/* Website navigation */}
            <Navbar />

            {/* Main movie collection */}
            <main className="flex-1">
                <MovieList />
            </main>

            {/* Website footer */}
            <Footer />

        </div>
    );
}
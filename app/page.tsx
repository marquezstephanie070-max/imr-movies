/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Home Page
 *
 * This program creates the main page of the IMR website.
 * It uses the MovieList components as input.
 * The components are organized into a single page layout.
 * Tailwind CSS controls the spacing, background and positioning.
 * The output is a complete movie listing webpage.
 */

import MovieBoard from "@/components/MovieBoard";

export default function Home() {
    return (
        <div className="flex flex-1 flex-col bg-slate-50">
            {/* Main movie collection */}
            <main className="flex-1">
                <MovieBoard />  
            </main>
        </div>
    );
}
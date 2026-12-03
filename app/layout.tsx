/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Root Layout
 *
 * This component defines the global layout of the IMR website.
 * It receives page components as input through the children property.
 * It configures the global fonts, styles and website metadata.
 * The metadata provides the website title and description.
 * The output is a consistent HTML structure for all website pages.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AuthProvider from "@/components/AuthProvider";

// Global font configuration
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// Website title and description
export const metadata: Metadata = {
    title: "IMR Movie Rentals",
    description: "Internet Movies Rental Company - Movie Database Management System",
};

// Global website layout
export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
        <body className="min-h-screen flex flex-col">
            <AuthProvider>
                {/* Website navigation */}
                <Navbar />
                
                {children}
                
                {/* Website footer */}
                <Footer />
            </AuthProvider>
        </body>
    </html>
    );
}
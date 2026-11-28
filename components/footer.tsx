/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Footer
 *
 * This component creates the footer for the IMR website.
 * It uses predefined company information and contact details as input.
 * The information is organized into three separate sections.
 * Tailwind CSS is used to style the layout and appearance.
 * The output is a responsive footer displayed at the bottom of the website.
 */

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-gray-300 px-8 py-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Company information */}
                <div>
                    <h2 className="text-white text-xl font-bold mb-3">
                        IMR Movie Rentals
                    </h2>

                    <p className="text-sm leading-relaxed">
                        Internet Movies Rental Company provides an
                        efficient platform for managing and organizing
                        movie information.
                    </p>
                </div>

                {/* Contact information */}
                <div>
                    <h2 className="text-white font-semibold mb-3">
                        Contact Us
                    </h2>

                    <p className="text-sm mb-2">
                        Email: info@imr.example
                    </p>

                    <p className="text-sm mb-2">
                        Phone: (403) 555-0100
                    </p>

                    <p className="text-sm">
                        Calgary, Alberta, Canada
                    </p>
                </div>

                {/* Business hours */}
                <div>
                    <h2 className="text-white font-semibold mb-3">
                        Business Hours
                    </h2>

                    <p className="text-sm mb-2">
                        Monday - Friday
                    </p>

                    <p className="text-sm">
                        9:00 AM - 5:00 PM
                    </p>
                </div>

            </div>

            {/* Copyright section */}
            <div className="max-w-7xl mx-auto border-t border-slate-700 mt-8 pt-5 text-center text-sm">
                &copy; 2026 Internet Movies Rental Company.
                All rights reserved.
            </div>
        </footer>
    );
}
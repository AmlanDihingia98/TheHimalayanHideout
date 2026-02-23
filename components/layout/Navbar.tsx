"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Accommodations", href: "#accommodations" },
        { name: "Amenities", href: "#amenities" },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-nav py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-2xl font-heading font-bold tracking-tighter">
                    <span className="text-rasta-gradient">THE</span>
                    <span className="text-white">HIDEOUT</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-rasta-gradient transition-all group-hover:w-full"></span>
                        </a>
                    ))}
                    <Button variant="rasta" size="sm" className="ml-4">
                        Book Now
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white hover:text-yellow-500 transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div
                className={`md:hidden absolute top-full left-0 w-full glass-panel border-t border-white/10 overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? "max-h-64 py-4" : "max-h-0"
                    }`}
            >
                <div className="container mx-auto px-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium text-gray-300 hover:text-white transition-colors block py-2 border-b border-white/5"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button variant="rasta" className="w-full mt-2">
                        Book Now
                    </Button>
                </div>
            </div>
        </nav>
    );
}

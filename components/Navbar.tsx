'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('Cases'); // Default to Cases

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleLinkClick = (linkName: string) => {
        setActiveLink(linkName);
        closeMenu();
    };

    const navLinks = [
        { name: 'Cases', href: '#cases' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            {/* Desktop and Mobile Navbar */}
            <nav className="bg-[#6B7379] text-white px-6 py-4 fixed top-0 left-0 right-0 z-40">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-lg font-normal">
                        SadikIshtiaq
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => handleLinkClick(link.name)}
                                className={`text-lg font-normal hover:opacity-80 transition-all duration-200 ${activeLink === link.name ? 'text-[#9CA3A8]' : 'text-white'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Hamburger Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden flex flex-col gap-1.5 w-6 h-5 justify-center items-center focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        <span className="w-full h-0.5 bg-white block"></span>
                        <span className="w-full h-0.5 bg-white block"></span>
                        <span className="w-full h-0.5 bg-white block"></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black z-50 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="px-6 py-4 flex items-center justify-between">
                    {/* Logo in Mobile Menu */}
                    <Link href="/" onClick={closeMenu} className="text-white text-base font-normal">
                        Lucas Berghoef™
                    </Link>

                    {/* Close Button */}
                    <button
                        onClick={closeMenu}
                        className="text-white w-6 h-6 flex items-center justify-center focus:outline-none"
                        aria-label="Close menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Links */}
                <div className="flex flex-col px-6 pt-16 gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => handleLinkClick(link.name)}
                            className={`text-5xl font-normal hover:opacity-80 transition-all duration-200 ${activeLink === link.name ? 'text-red-600' : 'text-white'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

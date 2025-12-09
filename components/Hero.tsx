'use client';

import Link from 'next/link';

export default function Hero() {
    return (
        <section className="flex flex-col justify-between px-6 py-12 md:py-16 md:mt-20">
            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center gap-6">
                {/* Heading and Button Container */}
                <div className="w-full flex flex-col md:flex-row md:items-start md:justify-between md:gap-8 relative">
                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-[5.625rem] font-normal leading-[1.1] text-white max-w-4xl">
                        Crafting visual personalities for digital-first brands
                    </h1>

                    {/* Selected Work Button - Desktop Only, Right Aligned */}
                    <Link
                        href="#cases"
                        className="hidden md:flex items-center gap-2 text-base text-white hover:opacity-80 transition-opacity whitespace-nowrap mt-2 absolute bottom-0 right-0"
                    >
                        Selected work
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </Link>
                </div>

                {/* Selected Work Button - Mobile Only, Right Aligned Below Heading */}
                <div className="md:hidden flex justify-end">
                    <Link
                        href="#cases"
                        className="flex items-center gap-2 text-sm text-white hover:opacity-80 transition-opacity"
                    >
                        Selected work
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Footer Section */}
            <div className="max-w-7xl mx-auto w-full mt-7">
                {/* Horizontal Divider - Hidden on Mobile */}
                <div className="w-full h-[2px] bg-white mb-5"></div>

                {/* Footer Content */}
                <div className="flex items-center justify-between text-sm text-white">
                    {/* Left Side */}
                    <div className="flex items-center gap-8">
                        <span>1.0</span>
                        <span className="hidden md:inline">Multidisciplinary Designer & Art Director</span>
                    </div>

                    {/* Center - Email (Desktop Only) */}
                    <a
                        href="mailto:hello@lucasberghoef.com"
                        className="hidden md:inline hover:opacity-80 transition-opacity"
                    >
                        hello@lucasberghoef.com
                    </a>

                    {/* Right Side - Copyright Only */}
                    <span>© 2025</span>
                </div>
            </div>
        </section>
    );
}

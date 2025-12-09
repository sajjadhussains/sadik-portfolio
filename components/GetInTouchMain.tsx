"use client"
export default function GetInTouchMain() {
    return (
        <section className="max-w-7xl mx-auto mt-12 px-4">
            <div className="relative">
                <p className="text-center text-[8rem] md:text-[12rem] leading-none font-bold text-white">GET IN</p>
                <p className="text-[8rem] md:text-[12rem] leading-none -mt-4 font-bold text-white">TOUCH</p>
                <div className="relative inline-block w-full">
                    <p className="text-center text-[8rem] md:text-[12rem] leading-none -mt-4 font-bold text-white">WITH ME</p>

                    {/* Rotating Circle Badge */}
                    <div className="absolute -top-[20%] right-12 md:right-64 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#d4ff00] flex items-center justify-center">
                        {/* Rotating Text Container */}
                        <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
                            <span className="text-xs md:text-sm font-bold text-black whitespace-nowrap">
                                Go to Contact
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes spin-slow {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }
                
                .animate-spin-slow {
                    animation: spin-slow 10s linear infinite;
                }
            `}</style>
        </section>
    );
}
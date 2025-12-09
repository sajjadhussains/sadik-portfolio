import GetInTouchMain from "./GetInTouchMain";

const GetInTouch = () => {
    return (
        <>
            <GetInTouchMain />

            <footer className="w-full px-6 py-8 md:py-12">
                <div className="max-w-7xl mx-auto">
                    {/* Horizontal Divider */}
                    <div className="w-full h-[1px] bg-white/30 mb-8"></div>

                    {/* Footer Content - Three Column Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-sm text-white/80">
                        {/* Left: Social Media Links */}
                        <div>
                            <p className="mb-3 text-white/60">Social Media</p>
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    Instagram
                                </a>
                                <span>—</span>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    LinkedIn
                                </a>
                                <span>—</span>
                                <a
                                    href="https://behance.net"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    Behance
                                </a>
                                <span>—</span>
                                <a
                                    href="https://dribbble.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    Dribbble
                                </a>
                            </div>
                        </div>

                        {/* Center: Email */}
                        <div className="md:text-center">
                            <p className="mb-3 text-white/60">Email</p>
                            <a
                                href="mailto:hello@lucasberghoef.com"
                                className="hover:text-white transition-colors"
                            >
                                hello@lucasberghoef.com
                            </a>
                        </div>

                        {/* Right: Copyright */}
                        <div className="md:text-right">
                            <p className="mb-3 text-white/60">Copyright</p>
                            <p>© 2025 Lucas Berghoef</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default GetInTouch;


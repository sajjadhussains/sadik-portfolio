import Image from 'next/image';

interface PortfolioSectionProps {
    image: string;
    title: string;
    description: string;
    number: string;
    imagePosition?: 'left' | 'right';
    index: number;
}

export default function PortfolioSection({
    image,
    title,
    description,
    number,
    imagePosition = 'right',
    index,
}: PortfolioSectionProps) {
    const isImageRight = imagePosition === 'right';

    return (
        <div className={`flex flex-col w-full lg:flex-row lg:relative ${index > 0 ? 'lg:-mt-32' : ''}`}>
            {isImageRight ? (
                <>
                    {/* Image Section - Mobile Top / Desktop Right */}
                    <div className="w-full lg:w-[49%] h-[600px] lg:h-[1246px] order-1 lg:order-2 lg:ml-auto lg:relative">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Text Section - Mobile Bottom / Desktop Left */}
                    <div className="w-full lg:w-[541px] flex items-center px-6 lg:px-0 py-12 lg:py-0 order-2 lg:order-1">
                        <div className="w-full lg:pl-12">
                            <p className="text-sm text-gray-400 uppercase tracking-wider mb-4">
                                {number}
                            </p>
                            <h2 className="text-3xl lg:text-4xl font-light text-white mb-6 leading-tight">
                                {title}
                            </h2>
                            <button className="flex items-center gap-2 text-white hover:gap-3 transition-all">
                                <span className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                                <span>View Case</span>
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Image Section - Mobile Top / Desktop Left */}
                    <div className="w-full lg:w-[49%] h-[600px] lg:h-[1246px] order-1 lg:relative">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Text Section - Mobile Bottom / Desktop Right */}
                    <div className="w-full lg:w-[50%] flex items-center justify-center px-6 py-12 lg:py-0 order-2">
                        <div className="max-w-md">
                            <p className="text-sm text-gray-400 uppercase tracking-wider mb-4">
                                {number}
                            </p>
                            <h2 className="text-3xl lg:text-4xl font-light text-white mb-6 leading-tight">
                                {title}
                            </h2>
                            <button className="flex items-center gap-2 text-white hover:gap-3 transition-all">
                                <span className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </span>
                                <span>View Case</span>
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

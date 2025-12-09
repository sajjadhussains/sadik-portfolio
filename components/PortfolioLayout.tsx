import PortfolioSection from './PortfolioSection';

interface PortfolioItem {
    number: string;
    title: string;
    description: string;
    image: string;
    imagePosition: 'left' | 'right';
}

const portfolioItems: PortfolioItem[] = [
    {
        number: '1',
        title: 'Grounding the future of Polestar\'s platform',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'right',
    },
    {
        number: '2',
        title: 'Designing daily digital luxury news',
        description: '',
        image: '/images/case2.jpeg',
        imagePosition: 'left',
    },
    {
        number: '3',
        title: 'Attractive insights for home buyers',
        description: '',
        image: '/images/case3.jpeg',
        imagePosition: 'right',
    },
    {
        number: '4',
        title: 'Fourth project title',
        description: '',
        image: '/images/case4.jpeg',
        imagePosition: 'left',
    },
    {
        number: '5',
        title: 'Fifth project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'right',
    },
    {
        number: '6',
        title: 'Sixth project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'left',
    },
    {
        number: '7',
        title: 'Seventh project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'right',
    },
    {
        number: '8',
        title: 'Eighth project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'left',
    },
    {
        number: '9',
        title: 'Ninth project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'right',
    },
    {
        number: '10',
        title: 'Tenth project title',
        description: '',
        image: '/images/case1.jpeg',
        imagePosition: 'left',
    },
];

export default function PortfolioLayout() {
    return (
        <div className="max-w-7xl mx-auto min-h-screen">
            {portfolioItems.map((item, index) => (
                <PortfolioSection
                    key={index}
                    index={index}
                    number={item.number}
                    title={item.title}
                    description={item.description}
                    image={item.image}
                    imagePosition={item.imagePosition}
                />
            ))}
        </div>
    );
}
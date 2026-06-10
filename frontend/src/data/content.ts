export type Skill = {
    title: string;
    percent: number;
    description: string;
};

export type Project = {
    title: string;
    description: string;
    category: 'Frontend' | 'Backend' | 'Full Stack' | 'AI';
    tech: string[];
    github: string;
    demo: string;
    image: string;
};

export type ExperienceItem = {
    title: string;
    period: string;
    type: 'Work' | 'Education';
    description: string;
};

export type Service = {
    title: string;
    description: string;
};

export const content = {
    hero: {
        name: 'Emir Ibragimov',
        role: 'Full Stack Developer',
        summary:
            'I design and build fast, elegant digital products with a strong focus on user experience, performance, and clean architecture.',
        image:
            '/5280498747127306933.jpg',
    },
    about: {
        intro:
            'I am a developer who enjoys turning ideas into scalable web apps, robust APIs, and polished user interfaces. My work blends product thinking, technical depth, and a product-minded approach to building modern digital experiences.',
        experience: '4+ years of experience developing products for startups, e-commerce, and SaaS teams.',
        stack: 'Python, FastAPI, Django, React, TypeScript, PostgreSQL, Docker, and cloud-native delivery.',
    },
    skills: [
        { title: 'Python', percent: 92, description: 'Backend logic, automation, APIs' },
        { title: 'FastAPI', percent: 95, description: 'High-performance async APIs' },
        { title: 'Django', percent: 88, description: 'Reliable web applications' },
        { title: 'PostgreSQL', percent: 90, description: 'Database design and optimization' },
        { title: 'SQLAlchemy', percent: 89, description: 'ORM and database workflows' },
        { title: 'React', percent: 91, description: 'Modern component-driven UI' },
        { title: 'TypeScript', percent: 93, description: 'Scalable front-end architecture' },
        { title: 'JavaScript', percent: 90, description: 'Interactive experiences' },
        { title: 'HTML', percent: 94, description: 'Semantic and accessible markup' },
        { title: 'CSS', percent: 92, description: 'Responsive and polished layouts' },
        { title: 'SCSS', percent: 90, description: 'Maintainable styling systems' },
        { title: 'Git', percent: 91, description: 'Version control and collaboration' },
        { title: 'Docker', percent: 87, description: 'Containerized deployments' },
    ] as Skill[],
    projects: [
        {
            title: 'Finance Dashboard',
            description: 'A modern analytics dashboard for tracking financial KPIs and investor insights.',
            category: 'Full Stack',
            tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
            github: 'https://github.com',
            demo: 'https://example.com',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
        },
        {
            title: 'AI Support Assistant',
            description: 'An intelligent support bot that automates FAQs and escalations with a lightweight AI layer.',
            category: 'AI',
            tech: ['Python', 'FastAPI', 'OpenAI', 'React'],
            github: 'https://github.com',
            demo: 'https://example.com',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
        },
        {
            title: 'E-commerce Storefront',
            description: 'A high-converting storefront with product filtering, cart logic, and order management.',
            category: 'Frontend',
            tech: ['React', 'SCSS', 'Vite'],
            github: 'https://github.com',
            demo: 'https://example.com',
            image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
        },
        {
            title: 'Order Management API',
            description: 'A robust backend service for handling orders, payments, and inventory updates.',
            category: 'Backend',
            tech: ['Django', 'PostgreSQL', 'Docker'],
            github: 'https://github.com',
            demo: 'https://example.com',
            image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        },
    ] as Project[],
    experience: [
        {
            title: 'Senior Full Stack Developer',
            period: '2022 - Present',
            type: 'Work',
            description: 'Leading end-to-end product development for SaaS products with React and FastAPI.',
        },
        {
            title: 'Computer Science BSc',
            period: '2018 - 2022',
            type: 'Education',
            description: 'Focused on software engineering, distributed systems, and human-computer interaction.',
        },
        {
            title: 'Frontend Engineer',
            period: '2020 - 2022',
            type: 'Work',
            description: 'Built performant interfaces and polished design systems for e-commerce platforms.',
        },
    ] as ExperienceItem[],
    services: [
        { title: 'Разработка сайтов', description: 'Сайты с сильным UX, адаптивным дизайном и быстрым временем загрузки.' },
        { title: 'Разработка API', description: 'Надёжные и масштабируемые REST/GraphQL API на FastAPI и Django.' },
        { title: 'Telegram боты', description: 'Автоматизация процессов и коммуникации через Telegram.' },
        { title: 'Интернет-магазины', description: 'Полноценные каталоги товаров, корзины и управление заказами.' },
        { title: 'Маркетплейсы', description: 'Площадки с гибкой логикой, фильтрами и комплексной интеграцией.' },
    ] as Service[],
    socials: [
        { label: 'Github', href: 'https://github.com', icon: 'github' },
        { label: 'Telegram', href: 'https://t.me', icon: 'telegram' },
        { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
        { label: 'Email', href: 'mailto:emir@example.com', icon: 'email' },
    ],
};

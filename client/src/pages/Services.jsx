const services = [
    {
        id: 1,
        number: '01',
        icon: '💻',
        name: 'Web Development',
        description:
            'We build modern, responsive websites and powerful web applications tailored to your business needs.',
        tag: 'Development',
    },
    {
        id: 2,
        number: '02',
        icon: '🎨',
        name: 'UI/UX Design',
        description:
            'We create beautiful, user-friendly digital experiences that keep your customers engaged.',
        tag: 'Design',
    },
    {
        id: 3,
        number: '03',
        icon: '📈',
        name: 'Digital Marketing',
        description:
            'Grow your online presence with strategic marketing campaigns that bring measurable results.',
        tag: 'Marketing',
    },
    {
        id: 4,
        number: '04',
        icon: '🚀',
        name: 'Business Consulting',
        description:
            'Get expert guidance, smart strategies and practical solutions to accelerate business growth.',
        tag: 'Consulting',
    },
];

function Services() {
    return (
        <div className="min-h-screen bg-slate-50">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>

                <div className="relative mx-auto max-w-7xl">
                    <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
                        WHAT WE OFFER
                    </span>

                    <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Solutions that help
                        <span className="text-blue-400"> your business grow.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                        From innovative web development to creative design and
                        digital marketing, we help turn your ideas into reality.
                    </p>

                    <a
                        href="#our-services"
                        className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
                    >
                        Explore Our Services →
                    </a>
                </div>
            </section>

            {/* Services Section */}
            <section
                id="our-services"
                className="mx-auto max-w-7xl px-6 py-20"
            >
                <div className="mb-12 text-center">
                    <p className="font-semibold uppercase tracking-widest text-blue-600">
                        Our Expertise
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                        What We Do Best
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                        Everything you need to build, improve and grow your
                        digital business.
                    </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl transition group-hover:bg-blue-600">
                                    <span className="transition group-hover:scale-110">
                                        {service.icon}
                                    </span>
                                </div>

                                <span className="text-sm font-bold text-slate-300">
                                    {service.number}
                                </span>
                            </div>

                            <span className="mt-7 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                {service.tag}
                            </span>

                            <h3 className="mt-4 text-xl font-bold text-slate-900">
                                {service.name}
                            </h3>

                            <p className="mt-3 min-h-24 text-sm leading-7 text-slate-500">
                                {service.description}
                            </p>

                            <div className="mt-5 border-t border-slate-100 pt-5">
                                <span className="font-semibold text-blue-600 transition group-hover:tracking-wide">
                                    Learn more →
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="mx-6 mb-16 rounded-3xl bg-blue-600 px-6 py-14 text-center text-white sm:mx-auto sm:max-w-7xl sm:px-12">
                <h2 className="text-3xl font-bold sm:text-4xl">
                    Have a project in mind?
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-blue-100">
                    Let's work together to create something amazing for your
                    business.
                </p>

                <a
                    href="/contact"
                    className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                >
                    Contact Us →
                </a>
            </section>

        </div>
    );
}

export default Services;

import { Link } from 'react-router-dom';
import ActiveUsers from '../components/ActiveUsers';

const features = [
    { icon: '💻', title: 'Web Development', description: 'Modern and scalable web applications.' },
    { icon: '🎨', title: 'UI/UX Design', description: 'Beautiful and user-friendly experiences.' },
    { icon: '📈', title: 'Digital Marketing', description: 'Grow your brand and reach more customers.' },
];

function Home() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-950 px-6 py-28 text-white">
                <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
                            Welcome to Ritz Media World
                        </span>

                        <h1 className="mt-7 text-5xl font-bold leading-tight sm:text-6xl">
                            We Build Digital
                            <span className="text-blue-400"> Experiences.</span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                            We help businesses grow through innovative technology,
                            creative design and powerful digital solutions.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link to="/services" className="rounded-lg bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-500">
                                Explore Services →
                            </Link>
                            <Link to="/contact" className="rounded-lg border border-slate-500 px-7 py-3 font-semibold hover:bg-white hover:text-slate-900">
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
                        <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 p-8">
                            <p className="text-sm font-medium text-blue-100">OUR APPROACH</p>
                            <h2 className="mt-5 text-4xl font-bold">
                                Ideas into Impact.
                            </h2>
                            <p className="mt-4 leading-7 text-blue-100">
                                Combining creativity, strategy and technology to
                                create meaningful digital experiences.
                            </p>
                            <div className="mt-10 grid grid-cols-2 gap-4">
                                <div className="rounded-xl bg-white/15 p-4">
                                    <p className="text-3xl font-bold">01</p>
                                    <p className="mt-2 text-sm">Think creatively</p>
                                </div>
                                <div className="rounded-xl bg-white/15 p-4">
                                    <p className="text-3xl font-bold">02</p>
                                    <p className="mt-2 text-sm">Build smartly</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <div className="text-center">
                    <p className="font-semibold uppercase tracking-widest text-blue-600">What We Do</p>
                    <h2 className="mt-3 text-4xl font-bold text-slate-900">
                        Digital Solutions for Growth
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-slate-500">
                        We combine technology and creativity to help your business
                        move forward.
                    </p>
                </div>

                <div className="mt-14 grid gap-7 md:grid-cols-3">
                    {features.map((feature) => (
                        <div key={feature.title} className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-2 hover:shadow-xl">
                            <div className="text-4xl">{feature.icon}</div>
                            <h3 className="mt-6 text-xl font-bold text-slate-900">{feature.title}</h3>
                            <p className="mt-3 leading-7 text-slate-500">{feature.description}</p>
                            <Link to="/services" className="mt-6 inline-block font-semibold text-blue-600">
                                Learn more →
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Active Users */}
            <section className="mx-auto max-w-7xl px-6 py-8">
                <ActiveUsers />
            </section>


            {/* CTA */}
            <section className="bg-blue-600 px-6 py-20 text-center text-white">
                <h2 className="text-3xl font-bold sm:text-4xl">Ready to build something great?</h2>
                <p className="mt-4 text-blue-100">Let's discuss your next digital project.</p>
                <Link to="/contact" className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 hover:bg-blue-50">
                    Get in Touch →
                </Link>
            </section>

        </div>
    );
}

export default Home;

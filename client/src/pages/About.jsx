import { Link } from 'react-router-dom';

const values = [
    { icon: '💡', title: 'Innovation', description: 'We explore fresh ideas and modern technologies to solve real problems.' },
    { icon: '🤝', title: 'Collaboration', description: 'We believe great results come from strong partnerships and teamwork.' },
    { icon: '⭐', title: 'Quality', description: 'We focus on delivering thoughtful, reliable and user-friendly solutions.' },
];

function About() {
    return (
        <div className="bg-white">
            <section className="bg-slate-950 px-6 py-24 text-center text-white">
                <p className="font-semibold uppercase tracking-widest text-blue-400">Who We Are</p>
                <h1 className="mt-5 text-5xl font-bold">About Ritz Media World</h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    We bring creativity, technology and strategy together to
                    build meaningful digital experiences.
                </p>
            </section>

            <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
                <div>
                    <p className="font-semibold uppercase tracking-widest text-blue-600">Our Story</p>
                    <h2 className="mt-4 text-4xl font-bold leading-tight text-slate-900">
                        Turning ideas into digital possibilities.
                    </h2>
                    <p className="mt-6 leading-8 text-slate-600">
                        Ritz Media World focuses on helping businesses establish
                        and improve their digital presence through web development,
                        design and marketing solutions.
                    </p>
                    <p className="mt-4 leading-8 text-slate-600">
                        Our approach combines creative thinking, practical
                        problem-solving and technology to deliver useful digital
                        experiences.
                    </p>
                    <Link to="/contact" className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500">
                        Work With Us →
                    </Link>
                </div>

                <div className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 p-12 text-white">
                    <div>
                        <div className="text-7xl">🌐</div>
                        <h3 className="mt-8 text-3xl font-bold">Building for the digital future.</h3>
                        <p className="mt-4 leading-7 text-blue-100">
                            Creative ideas. Thoughtful execution. Meaningful outcomes.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center">
                        <p className="font-semibold uppercase tracking-widest text-blue-600">Our Principles</p>
                        <h2 className="mt-3 text-4xl font-bold text-slate-900">What Drives Us</h2>
                    </div>

                    <div className="mt-14 grid gap-7 md:grid-cols-3">
                        {values.map((value) => (
                            <div key={value.title} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg">
                                <div className="text-4xl">{value.icon}</div>
                                <h3 className="mt-5 text-xl font-bold text-slate-900">{value.title}</h3>
                                <p className="mt-3 leading-7 text-slate-500">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;

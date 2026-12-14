import { Link } from 'react-router-dom';

const products = [
    {
        id: 1,
        icon: '🛒',
        category: 'E-Commerce',
        name: 'Online Store',
        description: 'A modern shopping experience with product discovery and a streamlined buying journey.',
    },
    {
        id: 2,
        icon: '📊',
        category: 'Business',
        name: 'Analytics Dashboard',
        description: 'Turn business information into clear insights with interactive dashboards.',
    },
    {
        id: 3,
        icon: '📱',
        category: 'Web Application',
        name: 'Customer Portal',
        description: 'Give customers a convenient place to access services and manage their accounts.',
    },
    {
        id: 4,
        icon: '⚙️',
        category: 'Automation',
        name: 'Business Management',
        description: 'Organize business workflows and simplify everyday operations.',
    },
];

function Products() {
    return (
        <div className="min-h-screen bg-slate-50">
            <section className="bg-slate-950 px-6 py-24 text-center text-white">
                <p className="font-semibold uppercase tracking-widest text-blue-400">Our Products</p>
                <h1 className="mt-5 text-5xl font-bold">Solutions Built for You</h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    Explore digital product concepts designed to simplify
                    workflows and improve business experiences.
                </p>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <article key={product.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-2 hover:shadow-xl">
                            <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100 transition group-hover:from-blue-200 group-hover:to-indigo-200">
                                <span className="text-7xl transition group-hover:scale-110">{product.icon}</span>
                            </div>

                            <div className="p-7">
                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    {product.category}
                                </span>

                                <h2 className="mt-5 text-xl font-bold text-slate-900">{product.name}</h2>
                                <p className="mt-3 min-h-28 text-sm leading-7 text-slate-500">
                                    {product.description}
                                </p>

                                <Link to="/contact" className="mt-5 inline-block font-semibold text-blue-600">
                                    Enquire Now →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mx-6 mb-16 rounded-3xl bg-blue-600 px-6 py-14 text-center text-white sm:mx-auto sm:max-w-7xl">
                <h2 className="text-3xl font-bold">Looking for a custom solution?</h2>
                <p className="mt-4 text-blue-100">Let's build a product around your business needs.</p>
                <Link to="/contact" className="mt-7 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 hover:bg-blue-50">
                    Talk to Our Team →
                </Link>
            </section>
        </div>
    );
}

export default Products;

import { NavLink } from 'react-router-dom';

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
];

function Navbar() {
    return (
        <nav className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <h1 className="text-xl font-bold">
                    Ritz Media World
                </h1>

                <div className="flex gap-6 items-center">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `transition hover:text-amber-400 ${
                                    isActive
                                        ? 'text-amber-400 font-semibold'
                                        : 'text-white'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>

            </div>
        </nav>
    );
}

export default Navbar;

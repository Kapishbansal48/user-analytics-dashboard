import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="bg-slate-900 text-white text-center py-5">
                <p>
                    © 2026 Ritz Media World. All rights reserved.
                </p>
            </footer>
        </div>
    );
}

export default MainLayout;

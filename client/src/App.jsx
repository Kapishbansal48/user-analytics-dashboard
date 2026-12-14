import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MainLayout from './layouts/MainLayout';
import useAnalyticsTracker from './analytics/useAnalyticsTracker';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import Contact from './pages/Contact';

function AnalyticsTracker() {
    useAnalyticsTracker();

    return null;
}

function App() {
    return (
        <BrowserRouter>

            <AnalyticsTracker />

            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />
                </Route>
            </Routes>

        </BrowserRouter>
    );
}

export default App;

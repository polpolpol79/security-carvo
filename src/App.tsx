import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { BlogPost } from './pages/BlogPost';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

// motion imports removed if unused, but let's check if they are really unused or just missing in the template
import { ErrorBoundary } from './components/ui/ErrorBoundary';

function App() {
    return (
        <Router>
            <ErrorBoundary>
                <ScrollToTop />
                <div className="min-h-screen bg-transparent selection:bg-[#93D929] selection:text-black flex flex-col relative overflow-x-hidden">

                    {/* Main site-wide background is controlled in index.css (solid #D9D9D9) */}

                    <Header />
                    <main className="flex-grow relative z-10">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/blog/:id" element={<BlogPost />} />
                        </Routes>
                    </main>
                    <Footer />

                    {/* Floating WhatsApp Button */}
                    <a
                        href="https://wa.me/972500000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-none bg-[#93D929] shadow-lg hover:scale-110 transition-all border border-black/20"
                        aria-label="Contact us on WhatsApp"
                    >
                        <MessageCircle className="h-8 w-8 text-black" />
                    </a>
                </div>
            </ErrorBoundary>
        </Router>
    );
}

export default App;

import  { useState } from 'react';
import { Link } from 'react-router-dom';
import LiveTicker from './LiveTicker';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 glass-panel border-b border-[var(--glass-border)] bg-[var(--bg-dark)]/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center flex-1">
                         <div className="flex-shrink-0">
                            <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
                                ZOLULU <span className="text-[var(--accent-green)]">.</span>
                            </Link>
                        </div>
                        <div className="hidden lg:block ml-8 flex-1 max-w-xl">
                            <LiveTicker />
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link to="/news" className="text-gray-300 hover:text-[var(--accent-blue)] transition-colors text-sm font-semibold uppercase tracking-wide">AI News</Link>
                            <Link to="/tech-news" className="text-gray-300 hover:text-[var(--accent-blue)] transition-colors text-sm font-semibold uppercase tracking-wide">Tech News</Link>
                            <Link to="/about" className="text-gray-300 hover:text-[var(--accent-blue)] transition-colors text-sm font-semibold uppercase tracking-wide">About Us</Link>
                        </div>
                    </div>
                    
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden glass-panel border-b border-[var(--glass-border)]" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                         <Link to="/news" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">AI Agents</Link>
                         <Link to="/tech-news" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Robotics</Link>
                         <Link to="/about" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">About Zolulu</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};
export default Navbar;

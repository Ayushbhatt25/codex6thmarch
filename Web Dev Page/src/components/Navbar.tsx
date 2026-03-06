import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Sun, Moon, X } from 'lucide-react';

const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLight, setIsLight] = useState(() => document.documentElement.classList.contains('theme-light'));

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleTheme = () => {
        const root = document.documentElement;
        const next = !isLight;
        if (next) {
            root.classList.add('theme-light');
        } else {
            root.classList.remove('theme-light');
        }
        setIsLight(next);
    };

    return (
        <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="navbar-shell fixed top-0 left-0 w-full z-50 transition-all duration-300"
            style={{
                background: isLight
                    ? isScrolled ? 'rgba(3,7,30,0.97)' : '#03071e' // Dark blue in light theme
                    : isScrolled ? 'rgba(10,10,10,0.92)' : '#0a0a0a',
                borderBottom: isLight
                    ? '1px solid rgba(10,10,10,0.08)'
                    : '1px solid rgba(200,255,0,0.07)',
                boxShadow: isScrolled
                    ? isLight ? '0 4px 30px rgba(0,0,0,0.08)' : '0 4px 30px rgba(0,0,0,0.4)'
                    : 'none',
                backdropFilter: isScrolled ? 'blur(20px)' : 'none',
            }}
        >
            <div className="container mx-auto px-6 md:px-12 flex justify-between items-center py-4">
                {/* Logo */}
                <a href="#"
                    className="text-xl font-black tracking-tight hover:opacity-75 transition-opacity"
                    style={{ color: isLight ? '#f5f0e8' : '#f5f0e8' }} // Adjust logo text color for dark blue bg
                >
                    CODEX<span className="text-accent">CONQUER</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-7">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative text-sm font-semibold uppercase tracking-wider transition-colors duration-200 group"
                            style={{ color: 'rgba(245,240,232,0.6)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#f5f0e8')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
                        >
                            {link.name}
                            <span
                                className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                                style={{ background: isLight ? '#ef4444' : '#c8ff00' }}
                            />
                        </a>
                    ))}

                    <motion.a
                        whileHover={
                            isLight
                                ? { scale: 1.03, background: '#dc2626' }
                                : { scale: 1.03, background: '#b3e600' }
                        }
                        whileTap={{ scale: 0.97 }}
                        href="#contact"
                        className="px-5 py-2.5 text-sm font-black uppercase tracking-widest rounded-sm transition-all duration-200 flex items-center gap-1.5"
                        style={
                            isLight
                                ? { background: '#ef4444', color: '#ffffff' }
                                : { background: '#c8ff00', color: '#0a0a0a' }
                        }
                    >
                        Get a Quote <span>↗</span>
                    </motion.a>
                </div>

                {/* Right Actions (Toggle + Mobile Menu) */}
                <div className="flex items-center gap-4">
                    {/* Theme toggle - Visible on all screens */}
                    <button
                        onClick={toggleTheme}
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                        style={{
                            border: isLight ? '1px solid rgba(245,240,232,0.2)' : '1px solid rgba(200,255,0,0.25)',
                            color: isLight ? 'rgba(245,240,232,0.7)' : 'rgba(200,255,0,0.7)',
                        }}
                        aria-label="Toggle theme"
                    >
                        {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    </button>

                    <button
                        className="md:hidden transition-colors"
                        style={{ color: '#f5f0e8' }}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden border-t border-ink/10"
                        style={{ background: isLight ? '#03071e' : '#0a0a0a' }} // Updated mobile menu bg
                    >
                        <div className="px-6 py-6 flex flex-col gap-5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-semibold text-cream/70 hover:text-white uppercase tracking-wider transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

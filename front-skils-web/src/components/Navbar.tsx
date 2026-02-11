'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { smoothScrollTo } from '@/lib/smoothScroll';

const navLinks = [
    { label: 'Menú', target: 'menu' },
    { label: 'Experiencia', target: 'experiencia' },
    { label: 'Galería', target: 'galeria' },
    { label: 'Ubicación', target: 'ubicacion' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className={`fixed top-4 left-4 right-4 z-40 transition-all duration-300 ${isScrolled ? 'top-4' : 'top-6'
                    }`}
            >
                <div className="max-w-6xl mx-auto">
                    <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
                        {/* Logo */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="flex items-center gap-3 cursor-pointer"
                            aria-label="Volver al inicio"
                        >
                            <span className="text-xl font-light tracking-[0.15em] gradient-text">
                                SEDA & OLIVO
                            </span>
                        </button>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <button
                                    key={link.target}
                                    onClick={() => smoothScrollTo(link.target)}
                                    className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
                                >
                                    {link.label}
                                </button>
                            ))}

                            {/* CTA Button */}
                            <button
                                onClick={() => smoothScrollTo('reservas')}
                                className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black text-sm font-semibold px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 cursor-pointer"
                            >
                                Reservar
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
                            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                            aria-expanded={isMobileMenuOpen}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-24 left-4 right-4 z-30 md:hidden"
                    >
                        <div className="glass rounded-2xl p-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <button
                                    key={link.target}
                                    onClick={() => {
                                        smoothScrollTo(link.target);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="text-white/80 hover:text-white text-lg font-medium py-2 text-left transition-colors cursor-pointer"
                                >
                                    {link.label}
                                </button>
                            ))}
                            <hr className="border-white/10 my-2" />
                            <button
                                onClick={() => {
                                    smoothScrollTo('reservas');
                                    setIsMobileMenuOpen(false);
                                }}
                                className="btn-primary text-center"
                            >
                                Reservar mesa
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

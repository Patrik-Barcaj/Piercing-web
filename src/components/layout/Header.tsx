"use client";
import Link from 'next/link';
import { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-sage-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center">
                        <span className="font-serif text-2xl font-semibold text-charcoal-900 tracking-tight">
                            Acu<span className="text-sage-600">Piercing</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        {[
                            { name: 'O Nás', href: '#about' },
                            { name: 'Služby', href: '#services' },
                            { name: 'Galéria', href: '#gallery' },
                        ].map((item) => (
                            <Link key={item.name} href={item.href} className="text-charcoal-800 hover:text-sage-600 transition-colors font-medium">
                                {item.name}
                            </Link>
                        ))}
                        <Link href="/booking" className="bg-sage-600 hover:bg-sage-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                            Rezervovať
                        </Link>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 rounded-md text-charcoal-800 hover:text-sage-600 focus:outline-none"
                        >
                            <span className="sr-only">Otvoriť menu</span>
                            {isMenuOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-sage-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {[
                            { name: 'O Nás', href: '#about' },
                            { name: 'Služby', href: '#services' },
                            { name: 'Galéria', href: '#gallery' },
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block px-3 py-2 rounded-md text-base font-medium text-charcoal-800 hover:text-sage-600 hover:bg-sage-50"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="/booking"
                            className="block w-full text-center mt-4 bg-sage-600 hover:bg-sage-700 text-white px-4 py-3 rounded-md font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Rezervovať Termín
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;

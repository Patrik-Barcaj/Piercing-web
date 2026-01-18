import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-charcoal-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="col-span-1">
                        <h3 className="font-serif text-2xl font-semibold mb-4">
                            Acu<span className="text-sage-400">Piercing</span>
                        </h3>
                        <p className="text-sage-200 text-sm leading-relaxed">
                            Medicínsky piercing a akupunktúrne štúdio s holistickým prístupom k vášmu zdraviu a kráse.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-sage-200 mb-4">Rýchle Odkazy</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#about" className="text-sage-300 hover:text-white transition-colors">O Nás</a></li>
                            <li><a href="#services" className="text-sage-300 hover:text-white transition-colors">Služby</a></li>
                            <li><a href="#gallery" className="text-sage-300 hover:text-white transition-colors">Galéria</a></li>
                            <li><Link href="/booking" className="text-sage-300 hover:text-white transition-colors">Rezervácia</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-sage-200 mb-4">Kontakt</h4>
                        <ul className="space-y-2 text-sm text-sage-300">
                            <li>📧 info@acupiercing.sk</li>
                            <li>📞 +421 XXX XXX XXX</li>
                            <li>📍 Bratislava, Slovensko</li>
                            <li className="pt-2">
                                <strong className="text-white">Otváracie Hodiny:</strong><br />
                                Po-Pia: 10:00 - 19:00<br />
                                So: 10:00 - 16:00<br />
                                Ne: Zatvorené
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold text-sage-200 mb-4">Právne Informácie</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy-policy" className="text-sage-300 hover:text-white transition-colors">Ochrana Súkromia</Link></li>
                            <li><a href="#" className="text-sage-300 hover:text-white transition-colors">GDPR</a></li>
                            <li><a href="#" className="text-sage-300 hover:text-white transition-colors">Obchodné Podmienky</a></li>
                        </ul>
                        <div className="mt-4 flex space-x-4">
                            <a href="#" className="text-sage-300 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            </a>
                            <a href="#" className="text-sage-300 hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-sage-800 pt-8 mt-8 text-center text-sm text-sage-400">
                    <p>&copy; {new Date().getFullYear()} AcuPiercing. Všetky práva vyhradené.</p>
                    <p className="mt-2">GDPR Compliant • Medicínsky Certifikované Štúdio</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

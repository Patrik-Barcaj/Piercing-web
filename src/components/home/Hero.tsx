import Link from 'next/link';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-sage-50 via-white to-sage-50 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sage-100 rounded-full blur-3xl opacity-30 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-charcoal-100 rounded-full blur-3xl opacity-20 -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left: Text Content */}
                    <div className="space-y-6">
                        <div className="inline-block bg-sage-100 text-sage-700 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                            Medicínsky Piercing & Wellness
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal-900 leading-tight">
                            Akupunktúrny Piercing & <span className="text-sage-600">Holistická Terapia</span>
                        </h1>

                        <p className="text-lg text-charcoal-600 leading-relaxed">
                            Zažite dokonalú kombináciu klinickej presnosti a umeleckého vyjadrenia. Naše medicínske štúdio spája tradičnú akupunktúrnu múdrosť s moderným piercingom v bezpečnom, sterilnom a pokojnom prostredí.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/booking" className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-4 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-center">
                                Rezervovať Termín
                            </Link>
                            <a href="#services" className="border-2 border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-white px-8 py-4 rounded-full font-medium transition-all text-center">
                                Pozrieť Služby
                            </a>
                        </div>

                        <div className="flex items-center space-x-8 pt-6 text-sm text-charcoal-600">
                            <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-sage-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                <span>Licencovaní Odborníci</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-sage-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                <span>Medicínska Sterilita</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Image */}
                    <div className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src="/piercing_studio_interior.png"
                            alt="Akupunktúrny Piercing Štúdio"
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-6 text-white">
                            <p className="font-serif italic text-xl">"Rovnováha Tela & Mysle"</p>
                        </div>
                    </div>

                    {/* Floating Cards for Social Proof */}
                    <div className="absolute top-10 -right-4 bg-white p-4 rounded-xl shadow-lg animate-float hidden lg:block">
                        <div className="flex items-center space-x-2">
                            <span className="text-yellow-400">★★★★★</span>
                            <span className="font-bold text-charcoal-800">4.9/5</span>
                        </div>
                        <p className="text-xs text-charcoal-500">Na základe 500+ recenzií</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

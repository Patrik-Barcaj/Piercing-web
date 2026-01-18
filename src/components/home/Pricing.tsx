const Pricing = () => {
    const services = [
        {
            title: "Kurátorský Ušný Projekt",
            price: "60€+",
            description: "Kompletná styling a piercing služba pre súdržný vzhľad ucha.",
            features: ["Analýza Anatómie", "Styling Šperkov", "až 3 Piercingov", "Balíček Starostlivosti"],
            highlight: true
        },
        {
            title: "Jeden Piercing",
            price: "35€",
            description: "Presný piercing pre Lalôčik, Helix, Tragus alebo Nos.",
            features: ["Sterilný Postup", "Titánový Šperk Zahrnutý", "Bezpečnostná Kontrola", "Sprievodca Starostlivosťou"],
            highlight: false
        },
        {
            title: "Medicínska Akupunktúra",
            price: "120€",
            description: "Holistické sedenie pre úľavu od bolesti a rovnováhu.",
            features: ["Úvodná Konzultácia", "60 Min Sedenie", "Baňková Terapia", "Liečebný Plán"],
            highlight: false
        }
    ];

    return (
        <section className="py-20 bg-sage-50" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">Cenník Služieb</h2>
                    <p className="text-charcoal-600">Investujte do svojho zdravia a sebavyjadrenia.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className={`relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-sage-100 flex flex-col ${service.highlight ? 'scale-105 border-sage-300 ring-4 ring-sage-50 z-10' : ''}`}>
                            {service.highlight && (
                                <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-sage-600 text-white text-xs font-bold uppercase py-1 px-3 rounded-full">
                                    Najpopulárnejšie
                                </span>
                            )}
                            <h3 className="text-xl font-bold text-charcoal-800 mb-2">{service.title}</h3>
                            <div className="text-3xl font-serif font-bold text-sage-600 mb-4">{service.price}</div>
                            <p className="text-charcoal-500 mb-6 text-sm flex-grow">{service.description}</p>

                            <ul className="space-y-3 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-charcoal-600">
                                        <svg className="w-4 h-4 text-sage-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="/booking" className={`w-full py-3 rounded-lg font-medium transition-colors text-center block ${service.highlight ? 'bg-sage-600 text-white hover:bg-sage-700' : 'bg-charcoal-50 text-charcoal-800 hover:bg-charcoal-100'}`}>
                                Vybrať Službu
                            </a>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-charcoal-500">
                        💳 Vyžaduje sa záloha 20€ pri rezervácii • Zostatok platný pri návšteve
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

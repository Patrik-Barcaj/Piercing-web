"use client";
import { useState } from 'react';

const EducationalSection = () => {
    const [activeTab, setActiveTab] = useState<'acupuncture' | 'piercing'>('piercing');

    return (
        <section className="py-20 bg-white" id="about">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-4">Ako Prebieha Proces</h2>
                    <p className="text-charcoal-600 max-w-2xl mx-auto">Veríme v informované rozhodnutia. Dozvedte sa viac o našom holistickom prístupe k telesnému umeniu a wellness.</p>
                </div>

                {/* Tab Selection */}
                <div className="flex justify-center mb-12">
                    <div className="bg-sage-50 p-1 rounded-full flex">
                        <button
                            onClick={() => setActiveTab('piercing')}
                            className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'piercing' ? 'bg-sage-600 text-white shadow-md' : 'text-charcoal-600 hover:text-sage-600'}`}
                        >
                            Kurátorský Piercing
                        </button>
                        <button
                            onClick={() => setActiveTab('acupuncture')}
                            className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'acupuncture' ? 'bg-sage-600 text-white shadow-md' : 'text-charcoal-600 hover:text-sage-600'}`}
                        >
                            Medicínska Akupunktúra
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Content Side */}
                    <div>
                        {activeTab === 'piercing' ? (
                            <div className="space-y-8 animate-fadeIn">
                                <div>
                                    <h3 className="text-2xl font-bold text-charcoal-800 mb-3">Čo Je Kurátorský Piercing?</h3>
                                    <p className="text-charcoal-600 leading-relaxed">
                                        Nie je to len dierka; je to kompozícia. Navrhujeme piercing rozloženia, ktoré dopĺňajú vašu jedinečnú anatómiu, používajúc šperky ako umenie na zvýraznenie vašich prirodzených čŕt.
                                    </p>
                                </div>

                                <div className="border-l-4 border-sage-300 pl-6">
                                    <h4 className="font-semibold text-charcoal-800 mb-2">Typy Piercingu</h4>
                                    <ul className="space-y-2 text-charcoal-600 text-sm">
                                        <li>• <strong>Lalôčik (Lobe)</strong> - Klasický, najrýchlejšie sa hojí (6-8 týždňov)</li>
                                        <li>• <strong>Helix</strong> - Horná časť ucha, elegantný vzhľad (3-6 mesiacov)</li>
                                        <li>• <strong>Tragus</strong> - Malý výčnelok pred ušným kanálom (3-6 mesiacov)</li>
                                        <li>• <strong>Daith</strong> - Vnútorná chrupavka, populárny pre migrénu (6-9 mesiacov)</li>
                                        <li>• <strong>Conch</strong> - Stred ušnice, výrazný vzhľad (6-12 mesiacov)</li>
                                        <li>• <strong>Rook</strong> - Horná vnútorná chrupavka (6-12 mesiacov)</li>
                                        <li>• <strong>Nos (Nostril)</strong> - Bočná strana nosa (2-4 mesiace)</li>
                                        <li>• <strong>Septum</strong> - Nosová priehradka (6-8 týždňov)</li>
                                    </ul>
                                </div>

                                <div className="border-l-4 border-sage-300 pl-6">
                                    <h4 className="font-semibold text-charcoal-800 mb-2">Postup Krok za Krokom</h4>
                                    <ul className="space-y-2 text-charcoal-600 text-sm">
                                        <li>1. Konzultácia anatómie & výber šperkov</li>
                                        <li>2. Overenie sterilizácie (autokláv)</li>
                                        <li>3. Presné označenie & schválenie klientom</li>
                                        <li>4. Aseptická technika piercingu</li>
                                        <li>5. Vysvetlenie starostlivosti po zákroku</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-charcoal-800 mb-2">Starostlivosť Po Zákroku</h3>
                                    <p className="text-charcoal-600 text-sm">
                                        Poskytujeme fyziologický roztok a podrobné pokyny. Čas hojenia sa líši od 6 týždňov (lalôčiky) po 6-12 mesiacov (chrupavka). Dôležité je udržiavať čistotu, nemanipulovať s piercingom a vyhnúť sa alkoholu a peroxidu.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-fadeIn">
                                <div>
                                    <h3 className="text-2xl font-bold text-charcoal-800 mb-3">Čo Je Medicínska Akupunktúra?</h3>
                                    <p className="text-charcoal-600 leading-relaxed">
                                        Moderná adaptácia starovekej čínskej medicíny. Zameriavame sa na stimuláciu nervového systému na uvoľnenie chemikálií v svaloch, mieche a mozgu na podporu prirodzeného hojenia.
                                    </p>
                                </div>

                                <div className="border-l-4 border-sage-300 pl-6">
                                    <h4 className="font-semibold text-charcoal-800 mb-2">Pre Koho Je Vhodná?</h4>
                                    <ul className="space-y-2 text-charcoal-600 text-sm">
                                        <li>• Chronická bolesť a jej manažment</li>
                                        <li>• Úľava od stresu & úzkosti</li>
                                        <li>• Trpiaci migrénou</li>
                                        <li>• Podpora tráviaceh problémov</li>
                                        <li>• Podpora imunitného systému</li>
                                        <li>• Zlepšenie spánku</li>
                                    </ul>
                                </div>

                                <div className="border-l-4 border-sage-300 pl-6">
                                    <h4 className="font-semibold text-charcoal-800 mb-2">Priebeh Sedenia</h4>
                                    <ul className="space-y-2 text-charcoal-600 text-sm">
                                        <li>1. Úvodná konzultácia a anamnéza</li>
                                        <li>2. Určenie akupunktúrnych bodov</li>
                                        <li>3. Jemné zavedenie sterilných ihiel</li>
                                        <li>4. Relaxácia 30-45 minút</li>
                                        <li>5. Odstránenie ihiel a odporúčania</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-charcoal-800 mb-2">Zážitok</h3>
                                    <p className="text-charcoal-600 text-sm">
                                        Minimálny diskomfort. Sedenia trvajú 45-60 minút. Mnoho klientov sa cíti hlboko relaxovaných alebo energizovaných po sedení. Odporúčame sériu 6-8 sedení pre optimálne výsledky.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Visual Side */}
                    <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src={activeTab === 'piercing'
                                ? "/ear_piercing_curated.png"
                                : "/acupuncture_treatment.png"
                            }
                            alt={activeTab === 'piercing' ? 'Kurátorský Piercing' : 'Akupunktúra'}
                            className="w-full h-full object-cover transition-opacity duration-500"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default EducationalSection;

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-white">
            <Header />
            
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-serif font-bold text-charcoal-900 mb-8">Ochrana Osobných Údajov (GDPR)</h1>
                    
                    <div className="prose prose-lg max-w-none text-charcoal-700 space-y-6">
                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">1. Úvod</h2>
                            <p>
                                AcuPiercing rešpektuje vaše súkromie a zaväzuje sa chrániť vaše osobné údaje v súlade s nariadením GDPR (General Data Protection Regulation) a slovenskými zákonmi o ochrane osobných údajov.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">2. Aké Údaje Zbierame</h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Osobné údaje:</strong> Meno, priezvisko, email, telefónne číslo</li>
                                <li><strong>Zdravotné údaje:</strong> Informácie potrebné pre bezpečné vykonanie piercingu alebo akupunktúry (alergie, chronické ochorenia, tehotenstvo)</li>
                                <li><strong>Rezervačné údaje:</strong> Dátum, čas a typ služby</li>
                                <li><strong>Platobné údaje:</strong> Informácie o platbe zálohy (spracované bezpečne cez Stripe)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">3. Účel Spracovania Údajov</h2>
                            <p>Vaše údaje používame výlučne na:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Potvrdenie a správu vašej rezervácie</li>
                                <li>Komunikáciu týkajúcu sa vašej návštevy (potvrdenie, pripomienky)</li>
                                <li>Zabezpečenie bezpečného a vhodného ošetrenia na základe vášho zdravotného stavu</li>
                                <li>Spracovanie platieb</li>
                                <li>Zaslanie marketingových správ (len s vaším súhlasom)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">4. Právny Základ Spracovania</h2>
                            <p>Vaše údaje spracovávame na základe:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Súhlas:</strong> Výslovný súhlas pri rezervácii</li>
                                <li><strong>Plnenie zmluvy:</strong> Poskytnutie objednanej služby</li>
                                <li><strong>Oprávnený záujem:</strong> Zlepšovanie našich služieb</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">5. Uchovávanie Údajov</h2>
                            <p>
                                Vaše osobné údaje uchovávame po dobu nevyhnutnú na splnenie účelu, na ktorý boli získané:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Rezervačné údaje: 2 roky od poslednej návštevy</li>
                                <li>Zdravotné údaje: 10 rokov (v súlade s medicínskymi predpismi)</li>
                                <li>Marketingové súhlasy: Do odvolania súhlasu</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">6. Vaše Práva</h2>
                            <p>Máte právo:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>Prístup k údajom:</strong> Vyžiadať si kópiu vašich osobných údajov</li>
                                <li><strong>Oprava:</strong> Požiadať o opravu nesprávnych údajov</li>
                                <li><strong>Vymazanie:</strong> Požiadať o vymazanie vašich údajov ("právo byť zabudnutý")</li>
                                <li><strong>Obmedzenie:</strong> Obmedziť spracovanie vašich údajov</li>
                                <li><strong>Prenositeľnosť:</strong> Získať vaše údaje v strojovo čitateľnom formáte</li>
                                <li><strong>Námietka:</strong> Namietať proti spracovaniu vašich údajov</li>
                                <li><strong>Odvolanie súhlasu:</strong> Kedykoľvek odvolať súhlas so spracovaním</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">7. Bezpečnosť Údajov</h2>
                            <p>
                                Používame moderné technické a organizačné opatrenia na ochranu vašich údajov pred neoprávneným prístupom, stratou alebo zneužitím:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>SSL šifrovanie pre všetky online transakcie</li>
                                <li>Bezpečné uloženie zdravotných údajov</li>
                                <li>Prístup k údajom len pre oprávnený personál</li>
                                <li>Pravidelné bezpečnostné audity</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">8. Cookies</h2>
                            <p>
                                Naša webová stránka používa cookies na zlepšenie vášho zážitku. Používame len nevyhnutné cookies potrebné pre fungovanie rezervačného systému. Žiadne sledovacie alebo marketingové cookies nie sú použité bez vášho súhlasu.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">9. Kontakt</h2>
                            <p>
                                Pre uplatnenie vašich práv alebo akékoľvek otázky týkajúce sa ochrany osobných údajov nás kontaktujte:
                            </p>
                            <div className="bg-sage-50 p-4 rounded-lg mt-4">
                                <p><strong>AcuPiercing</strong></p>
                                <p>Email: privacy@acupiercing.sk</p>
                                <p>Telefón: +421 XXX XXX XXX</p>
                                <p>Adresa: Bratislava, Slovensko</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-charcoal-900 mb-4">10. Zmeny Tejto Politiky</h2>
                            <p>
                                Vyhradzujeme si právo aktualizovať túto politiku ochrany osobných údajov. O významných zmenách vás budeme informovať emailom alebo oznámením na našej webovej stránke.
                            </p>
                            <p className="text-sm text-charcoal-500 mt-4">
                                Posledná aktualizácia: Január 2026
                            </p>
                        </section>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

"use client";
import { useState } from 'react';
import Link from 'next/link';

// Mock Data - Services
const services = [
    { id: 1, name: "Konzultácia", duration: 15, price: 0, deposit: 0 },
    { id: 2, name: "Lalôčik (Lobe)", duration: 30, price: 35, deposit: 20 },
    { id: 3, name: "Helix", duration: 40, price: 45, deposit: 20 },
    { id: 4, name: "Tragus", duration: 40, price: 45, deposit: 20 },
    { id: 5, name: "Daith", duration: 45, price: 50, deposit: 20 },
    { id: 6, name: "Nos (Nostril)", duration: 35, price: 40, deposit: 20 },
    { id: 7, name: "Kurátorský Ušný Projekt", duration: 90, price: 80, deposit: 20 },
    { id: 8, name: "Akupunktúrne Sedenie", duration: 60, price: 120, deposit: 20 },
];

// Mock available time slots
const timeSlots = [
    "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"
];

const BookingWizard = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: null as any,
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        healthConditions: [] as string[],
        gdprConsent: false,
        marketingConsent: false,
        notes: ''
    });

    const [showEmailPreview, setShowEmailPreview] = useState(false);

    const updateFormData = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleHealthCondition = (condition: string) => {
        setFormData(prev => ({
            ...prev,
            healthConditions: prev.healthConditions.includes(condition)
                ? prev.healthConditions.filter(c => c !== condition)
                : [...prev.healthConditions, condition]
        }));
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleSubmit = async () => {
        // Simulate email sending
        setShowEmailPreview(true);
        setTimeout(() => {
            setShowEmailPreview(false);
            setStep(5); // Success state
        }, 2000);
    };

    // Generate Google Calendar link
    const generateGoogleCalendarLink = () => {
        const startDate = new Date(`${formData.date}T${formData.time}`);
        const endDate = new Date(startDate.getTime() + (formData.service?.duration || 60) * 60000);
        
        const formatDate = (date: Date) => {
            return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
        };

        const details = `Služba: ${formData.service?.name}\\nCena: €${formData.service?.price}\\nZáloha zaplatená: €${formData.service?.deposit}`;
        
        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=AcuPiercing - ${formData.service?.name}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent(details)}&location=AcuPiercing Štúdio, Bratislava`;
    };

    // Step 1: Service Selection
    const Step1 = () => (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-charcoal-800 mb-4">Vyberte Službu</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((svc) => (
                    <div
                        key={svc.id}
                        onClick={() => { updateFormData('service', svc); nextStep(); }}
                        className={`p-4 border rounded-xl cursor-pointer transition-all hover:border-sage-500 hover:bg-sage-50 ${formData.service?.id === svc.id ? 'border-sage-600 bg-sage-50 ring-2 ring-sage-600' : 'border-gray-200'}`}
                    >
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-charcoal-800">{svc.name}</span>
                            <span className="text-sage-600 font-bold">€{svc.price}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-charcoal-500">
                            <span>{svc.duration} min</span>
                            {svc.deposit > 0 && <span className="text-orange-600">Záloha: €{svc.deposit}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    // Step 2: Date & Time
    const Step2 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-charcoal-800">Vyberte Dátum & Čas</h3>
            <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-2">Dátum</label>
                <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-sage-500 focus:border-sage-500"
                    onChange={(e) => updateFormData('date', e.target.value)}
                    value={formData.date}
                />
            </div>

            {formData.date && (
                <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-2">Dostupné Časy</label>
                    <div className="grid grid-cols-4 gap-3">
                        {timeSlots.map(slot => (
                            <button
                                key={slot}
                                onClick={() => updateFormData('time', slot)}
                                className={`py-2 px-4 rounded-lg text-sm font-medium transition-colors ${formData.time === slot ? 'bg-sage-600 text-white' : 'bg-gray-100 text-charcoal-800 hover:bg-gray-200'}`}
                            >
                                {slot}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex justify-between pt-4">
                <button onClick={prevStep} className="text-charcoal-600 font-medium hover:text-charcoal-800">← Späť</button>
                <button
                    disabled={!formData.date || !formData.time}
                    onClick={nextStep}
                    className="bg-sage-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sage-700"
                >
                    Pokračovať →
                </button>
            </div>
        </div>
    );

    // Step 3: Personal Details & Health Form
    const Step3 = () => (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-charcoal-800">Vaše Údaje</h3>
            <div className="space-y-3">
                <input
                    type="text" placeholder="Celé Meno *"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-sage-500 focus:border-sage-500"
                    value={formData.name}
                    onChange={e => updateFormData('name', e.target.value)}
                />
                <input
                    type="email" placeholder="Email *"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-sage-500 focus:border-sage-500"
                    value={formData.email}
                    onChange={e => updateFormData('email', e.target.value)}
                />
                <input
                    type="tel" placeholder="Telefónne Číslo *"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-sage-500 focus:border-sage-500"
                    value={formData.phone}
                    onChange={e => updateFormData('phone', e.target.value)}
                />
                <textarea
                    placeholder="Poznámky (voliteľné)"
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-sage-500 focus:border-sage-500"
                    value={formData.notes}
                    onChange={e => updateFormData('notes', e.target.value)}
                />
            </div>

            <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100">
                <h4 className="font-semibold text-orange-900 mb-2">Zdravotný Dotazník (GDPR)</h4>
                <p className="text-xs text-orange-700 mb-3">Prosím, označte ak máte niektoré z nasledujúcich stavov:</p>
                <div className="space-y-2">
                    {['Cukrovka', 'Srdcové Ochorenie', 'Tehotenstvo', 'Keloidné Jazvy', 'Alergie na Kovy', 'Krvácavé Poruchy'].map(cond => (
                        <label key={cond} className="flex items-center space-x-2 cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="rounded text-sage-600 focus:ring-sage-500"
                                checked={formData.healthConditions.includes(cond)}
                                onChange={() => toggleHealthCondition(cond)}
                            />
                            <span className="text-sm text-charcoal-700">{cond}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="space-y-3 mt-4">
                <label className="flex items-start space-x-2 cursor-pointer">
                    <input
                        type="checkbox"
                        className="mt-1 rounded text-sage-600 focus:ring-sage-500"
                        checked={formData.gdprConsent}
                        onChange={e => updateFormData('gdprConsent', e.target.checked)}
                    />
                    <span className="text-xs text-charcoal-600">
                        Súhlasím so spracovaním osobných údajov podľa <Link href="/privacy-policy" className="text-sage-600 underline">GDPR</Link>. Potvrdzujem, že poskytnuté zdravotné informácie sú presné. *
                    </span>
                </label>

                <label className="flex items-start space-x-2 cursor-pointer">
                    <input
                        type="checkbox"
                        className="mt-1 rounded text-sage-600 focus:ring-sage-500"
                        checked={formData.marketingConsent}
                        onChange={e => updateFormData('marketingConsent', e.target.checked)}
                    />
                    <span className="text-xs text-charcoal-600">
                        Súhlasím s prijímaním marketingových správ a špeciálnych ponúk (voliteľné)
                    </span>
                </label>
            </div>

            <div className="flex justify-between pt-4">
                <button onClick={prevStep} className="text-charcoal-600 font-medium hover:text-charcoal-800">← Späť</button>
                <button
                    disabled={!formData.name || !formData.email || !formData.phone || !formData.gdprConsent}
                    onClick={nextStep}
                    className="bg-sage-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sage-700"
                >
                    Skontrolovať & Zaplatiť →
                </button>
            </div>
        </div>
    );

    // Step 4: Review & Payment
    const Step4 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-charcoal-800">Skontrolujte Rezerváciu</h3>
            <div className="bg-sage-50 p-4 rounded-lg space-y-2 text-sm text-charcoal-700">
                <div className="flex justify-between"><span>Služba:</span> <span className="font-semibold">{formData.service?.name}</span></div>
                <div className="flex justify-between"><span>Dátum:</span> <span className="font-semibold">{new Date(formData.date).toLocaleDateString('sk-SK')}</span></div>
                <div className="flex justify-between"><span>Čas:</span> <span className="font-semibold">{formData.time}</span></div>
                <div className="flex justify-between"><span>Trvanie:</span> <span className="font-semibold">{formData.service?.duration} min</span></div>
                <div className="flex justify-between border-t border-sage-200 pt-2 mt-2"><span>Celková Cena:</span> <span className="font-semibold">€{formData.service?.price}</span></div>
                {formData.service?.deposit > 0 && (
                    <div className="flex justify-between text-orange-600 font-semibold"><span>Záloha (online):</span> <span>€{formData.service?.deposit}</span></div>
                )}
                <div className="flex justify-between text-xs text-sage-600"><span>Zostatok (pri návšteve):</span> <span>€{formData.service?.price - (formData.service?.deposit || 0)}</span></div>
            </div>

            {/* Simulated Payment Element */}
            <div className="border border-gray-200 p-4 rounded-lg bg-white">
                <div className="text-sm font-semibold mb-3 flex items-center">
                    <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    Bezpečná Platba
                </div>
                <div className="flex space-x-2 mb-3">
                    <div className="h-8 w-12 bg-blue-100 rounded flex items-center justify-center text-xs font-bold text-blue-600">VISA</div>
                    <div className="h-8 w-12 bg-orange-100 rounded flex items-center justify-center text-xs font-bold text-orange-600">MC</div>
                    <div className="h-8 w-12 bg-purple-100 rounded flex items-center justify-center text-xs font-bold text-purple-600">💳</div>
                </div>
                <p className="text-xs text-gray-500">🔒 Zabezpečené cez Stripe (Simulované pre demo)</p>
                <p className="text-xs text-gray-500 mt-1">V produkčnej verzii tu bude skutočná platobná brána</p>
            </div>

            <div className="flex justify-between pt-4">
                <button onClick={prevStep} className="text-charcoal-600 font-medium hover:text-charcoal-800">← Späť</button>
                <button
                    onClick={handleSubmit}
                    className="bg-charcoal-900 text-white px-8 py-3 rounded-lg hover:bg-black shadow-lg flex-1 ml-4"
                >
                    Potvrdiť Rezerváciu
                </button>
            </div>
        </div>
    );

    // Step 5: Success
    const Step5 = () => (
        <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 className="text-2xl font-bold text-charcoal-900">Rezervácia Potvrdená!</h3>
            <p className="text-charcoal-600">Poslali sme potvrdenie na {formData.email}.</p>
            <p className="text-sm text-sage-600">📧 Email obsahuje detaily rezervácie a zdravotný formulár</p>
            <p className="text-sm text-sage-600">📱 Pripomienka príde 24 hodín pred termínom</p>

            <div className="bg-sage-50 p-4 rounded-lg text-left max-w-md mx-auto mt-6">
                <h4 className="font-semibold text-charcoal-800 mb-2">Vaša Rezervácia:</h4>
                <p className="text-sm text-charcoal-600">📅 {new Date(formData.date).toLocaleDateString('sk-SK')} o {formData.time}</p>
                <p className="text-sm text-charcoal-600">💼 {formData.service?.name}</p>
                <p className="text-sm text-charcoal-600">💰 Záloha zaplatená: €{formData.service?.deposit}</p>
            </div>

            <div className="flex flex-col space-y-3 mt-8 max-w-md mx-auto">
                <a 
                    href={generateGoogleCalendarLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zm-7 5h5v5h-5v-5z"></path></svg>
                    <span>Pridať do Google Kalendára</span>
                </a>
                <button 
                    onClick={() => window.print()}
                    className="flex items-center justify-center space-x-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <svg className="w-5 h-5 text-charcoal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                    <span>Vytlačiť Potvrdenie</span>
                </button>
                <Link href="/" className="text-sage-600 hover:underline py-2">← Späť na Domovskú Stránku</Link>
            </div>
        </div>
    );

    // Email Preview Modal
    const EmailPreview = () => (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sage-600 mx-auto mb-4"></div>
                    <h4 className="font-semibold text-charcoal-800 mb-2">Odosielanie Emailu...</h4>
                    <p className="text-sm text-charcoal-600">✉️ Potvrdzovací email</p>
                    <p className="text-sm text-charcoal-600">📋 Zdravotný formulár</p>
                    <p className="text-sm text-charcoal-600">📅 Kalendárna udalosť (.ics)</p>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-2xl mx-auto border border-sage-50">
                {step < 5 && (
                    <div className="flex justify-between mb-8">
                        {[1, 2, 3, 4].map(s => (
                            <div key={s} className={`h-2 flex-grow rounded-full mx-1 transition-all ${s <= step ? 'bg-sage-600' : 'bg-gray-100'}`}></div>
                        ))}
                    </div>
                )}

                {step === 1 && <Step1 />}
                {step === 2 && <Step2 />}
                {step === 3 && <Step3 />}
                {step === 4 && <Step4 />}
                {step === 5 && <Step5 />}
            </div>

            {showEmailPreview && <EmailPreview />}
        </>
    );
};

export default BookingWizard;

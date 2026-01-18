import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookingWizard from '@/components/booking/BookingWizard';

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-sage-50">
            <Header />
            
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Page Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-900 mb-4">
                            Rezervácia Termínu
                        </h1>
                        <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
                            Vyberte si službu a termín, ktorý vám vyhovuje. Proces rezervácie je jednoduchý a bezpečný.
                        </p>
                    </div>

                    {/* Trust Indicators */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-sage-100 text-center">
                            <div className="text-3xl mb-2">🔒</div>
                            <div className="font-semibold text-charcoal-800 text-sm">Bezpečná Platba</div>
                            <div className="text-xs text-charcoal-500">SSL Šifrovanie</div>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-sage-100 text-center">
                            <div className="text-3xl mb-2">✅</div>
                            <div className="font-semibold text-charcoal-800 text-sm">GDPR Compliant</div>
                            <div className="text-xs text-charcoal-500">Ochrana Údajov</div>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-sage-100 text-center">
                            <div className="text-3xl mb-2">📧</div>
                            <div className="font-semibold text-charcoal-800 text-sm">Okamžité Potvrdenie</div>
                            <div className="text-xs text-charcoal-500">Email & SMS</div>
                        </div>
                    </div>

                    {/* Booking Wizard */}
                    <BookingWizard />

                    {/* Help Section */}
                    <div className="mt-12 text-center">
                        <p className="text-sm text-charcoal-600 mb-2">
                            Potrebujete pomoc s rezerváciou?
                        </p>
                        <p className="text-sm text-sage-600">
                            📞 Zavolajte nám: +421 XXX XXX XXX<br />
                            📧 Email: info@acupiercing.sk
                        </p>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

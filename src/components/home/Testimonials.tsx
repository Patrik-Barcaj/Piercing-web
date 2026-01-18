"use client";
import { useState } from 'react';

const Testimonials = () => {
    const reviews = [
        {
            name: "Mária K.",
            role: "Klientka Ušného Projektu",
            text: "Bola som nervózna z daith piercingu pre moje migrémy, ale tím ma úplne upokojil. Akupunktúrne následné ošetrenie bolo zázrak!",
            rating: 5
        },
        {
            name: "Ján L.",
            role: "Pacient Akupunktúry",
            text: "Najčistejšie štúdio, aké som kedy videl. Personál je neuveriteľne odborný a atmosféra je taká upokojujúca. Vrelo odporúčam.",
            rating: 5
        },
        {
            name: "Eva R.",
            role: "Styling Klientka",
            text: "Milovala som kurátorský výber šperkov. Moje ucho vyzerá úžasne a zahojilo sa perfektne vďaka ich podrobnej starostlivosti.",
            rating: 5
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = () => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    };

    const prevReview = () => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    return (
        <section className="py-20 bg-charcoal-900 text-white overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-2xl font-semibold text-sage-200 mb-12 tracking-wider uppercase">Príbehy Klientov</h2>

                <div className="relative min-h-[250px] flex items-center justify-center">
                    <div className="absolute -top-10 left-10 text-8xl text-sage-800 opacity-20 font-serif">"</div>

                    <div className="z-10 transition-opacity duration-500 max-w-2xl mx-auto px-6">
                        <div className="flex justify-center mb-6 space-x-1">
                            {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            ))}
                        </div>
                        <p className="text-xl md:text-2xl font-serif leading-relaxed mb-6 italic">
                            {reviews[currentIndex].text}
                        </p>
                        <div className="font-semibold text-white">{reviews[currentIndex].name}</div>
                        <div className="text-sm text-sage-400">{reviews[currentIndex].role}</div>
                    </div>

                    {/* Navigation Buttons */}
                    <button onClick={prevReview} className="absolute left-0 md:-left-12 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-white/10 transition-colors">
                        <svg className="w-6 h-6 text-sage-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <button onClick={nextReview} className="absolute right-0 md:-right-12 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-white/10 transition-colors">
                        <svg className="w-6 h-6 text-sage-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

const Gallery = () => {
    const images = [
        { src: "/ear_piercing_curated.png", alt: "Kurátorský Ušný Piercing" },
        { src: "/piercing_studio_interior.png", alt: "Štúdio Interiér" },
        { src: "/piercing_jewelry.png", alt: "Kolekcia Šperkov" },
        { src: "/consultation.png", alt: "Konzultácia" },
        { src: "/acupuncture_treatment.png", alt: "Akupunktúrna Terapia" },
        { src: "/aftercare_products.png", alt: "Produkty Starostlivosti" }
    ];

    return (
        <section className="py-20 bg-white" id="gallery">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 mb-2">Naša Práca</h2>
                        <p className="text-charcoal-600">Presnosť a umenie v každom detaile.</p>
                    </div>
                    <a href="#" className="hidden md:block text-sage-600 font-medium hover:text-sage-700">Sledujte na Instagrame &rarr;</a>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                    {images.map((image, idx) => (
                        <div key={idx} className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="#" className="text-sage-600 font-medium hover:text-sage-700">Sledujte na Instagrame &rarr;</a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;

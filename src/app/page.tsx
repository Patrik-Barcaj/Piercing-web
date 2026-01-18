import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import EducationalSection from '@/components/home/EducationalSection';
import Pricing from '@/components/home/Pricing';
import Gallery from '@/components/home/Gallery';
import Testimonials from '@/components/home/Testimonials';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <EducationalSection />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Footer />
    </main>
  );
}

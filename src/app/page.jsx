import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import About from '@/components/About';
import Products from '@/components/Products';
import Facility from '@/components/Facility';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import StructuredData from '@/components/StructuredData';

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <SmoothScrollProvider navbar={<Navbar />}>
        <main className="flex-grow">
          <Hero />
          <Features />
          <About />
          <Products />
          <Facility />
          <Contact />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </>
  );
}

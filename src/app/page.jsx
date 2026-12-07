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
import { CANONICAL_HOME_URL, SITE_URL } from '@/data/catalog';

export default function HomePage() {
  return (
    <>
      <StructuredData
        pageType="CollectionPage"
        pageUrl={CANONICAL_HOME_URL}
        pageId={`${SITE_URL}/#catalogue`}
        pageName="Paper Cup Manufacturer in Gorakhpur | Laalji Associates"
        pageDescription="Disposable paper cup and paper glass manufacturing in Rajendra Nagar, Gorakhpur, Uttar Pradesh — 50 ml to 250 ml wholesale catalogue."
        includeItemList
      />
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

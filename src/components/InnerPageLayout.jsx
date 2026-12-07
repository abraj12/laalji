import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';

export default function InnerPageLayout({ children }) {
  return (
    <SmoothScrollProvider navbar={<Navbar />}>
      <main
        id="main-content"
        className="flex-grow pt-[68px] sm:pt-[72px] bg-[var(--catalogue-bg)]"
      >
        {children}
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

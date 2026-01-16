import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import BeforeAfter from '@/components/BeforeAfter';
import Gallery from '@/components/Gallery';
import FAQ from '@/components/FAQ';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import Map from '@/components/Map';

export default function Home() {
  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
       <Services />
       <About />
       <BeforeAfter />
       <Testimonials />
       <Gallery />
       <FAQ />
       <ContactForm />
       <Map />
       <Location />
       <Footer />
      </main>
    </div>
  );
}

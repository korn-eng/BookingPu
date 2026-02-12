import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Packages from '../components/Packages';
import Gallery from '../components/Gallery';
import Booking from '../components/Booking';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Packages />
      <Gallery />
      <About />
      <Booking />
      <Contact />
      <Footer />
    </main>
  );
}

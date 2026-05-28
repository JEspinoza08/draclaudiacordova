import { Navbar } from "./components/site/Navbar";
import { Hero } from "./components/site/Hero";
import { About } from "./components/site/About";
import { Specialties } from "./components/site/Specialties";
import { Blog } from "./components/site/Blog";
import { Testimonials } from "./components/site/Testimonials";
import { FAQ } from "./components/site/FAQ";
import { Contact } from "./components/site/Contact";
import { Footer } from "./components/site/Footer";
import { WhatsAppFAB } from "./components/site/WhatsAppFAB";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Blog />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

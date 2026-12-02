import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import HowItWorks from "./components/sections/HowItWorks";
import Gallery from "./components/sections/Gallery";
import Testimonials from "./components/sections/Testimonials";
import UpcomingEvents from "./components/sections/UpcomingEvents";
import Contact from "./components/sections/Contact";

const WHATSAPP = "919999999999";

import { useEffect, useState } from "react";

function FloatingWhatsApp() {
  const msg = encodeURIComponent("Hello Amyra Events! I'd like to know more about your event planning services.");
  return (
    <a
      href={`https://wa.me/${WHATSAPP}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6 sm:h-7 sm:w-7">
        <path d="M16.04 2.67A13.25 13.25 0 0 0 4.67 22.73L2.9 29.2l6.62-1.73a13.28 13.28 0 1 0 6.52-24.8Zm0 24.13c-2.02 0-4-.54-5.74-1.56l-.41-.24-3.93 1.03 1.05-3.83-.27-.42a10.88 10.88 0 1 1 9.3 5.02Zm5.98-8.16c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.4-.52-2.67-1.65-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.15 1.12-1.15 2.74s1.18 3.18 1.34 3.4c.16.22 2.32 3.54 5.62 4.96.79.34 1.4.55 1.88.7.79.25 1.51.22 2.08.13.63-.09 1.94-.79 2.22-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.63-.38Z" />
      </svg>
    </a>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A84C] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#8B6914] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#3D2010]">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <HowItWorks />
        <Gallery />
        <Testimonials />
        <UpcomingEvents />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}

export default App;

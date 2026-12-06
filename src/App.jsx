import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import ServiceAreas from "./components/ServiceAreas";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import ServiceDetail from "./pages/ServiceDetail";
import SEOHead from "./components/SEOHead";
import { siteConfig } from "./data/siteData";
import { PhoneCall, MessageCircle } from "lucide-react";

// Hash (#services, #contact) smooth scrolling helper
const ScrollHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollHandler />
      <div className="min-h-screen flex flex-col">
        <Navbar phone={siteConfig.phone} whatsapp={siteConfig.whatsapp} />

        <main className="flex-grow">
          <Routes>
            {/* Main Home Route (Direct Sections + Home SEO Meta Tags) */}
            <Route
              path="/"
              element={
                <>
                  <SEOHead
                    title={siteConfig.seo.defaultTitle}
                    description={siteConfig.seo.defaultDescription}
                    keywords={siteConfig.seo.keywords.join(", ")}
                    canonicalPath="/"
                  />
                  <Hero
                    phone={siteConfig.phone}
                    whatsapp={siteConfig.whatsapp}
                  />
                  <Services whatsapp={siteConfig.whatsapp} />
                  <WhyChooseUs />
                  <ServiceAreas />
                  <FaqSection />
                </>
              }
            />

            {/* Individual Service Detail Page Route */}
            <Route path="/services/:slug" element={<ServiceDetail />} />
          </Routes>
        </main>

        <Footer phone={siteConfig.phone} whatsapp={siteConfig.whatsapp} />

        {/* Desktop Floating Ultra-Pro WhatsApp Concierge Pill */}
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
            siteConfig.brandName,
          )},%20mujhe%20verified%20staff%20ki%20details%20chahiye.`}
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-3.5 bg-gradient-to-r from-[#0B132B] via-[#111B36] to-[#0B132B] text-white pl-3 pr-5 py-2.5 rounded-full shadow-2xl border border-emerald-400/50 hover:border-emerald-400 hover:-translate-y-1 active:scale-95 transition-all btn-whatsapp-ultra group"
        >
          <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <MessageCircle className="w-5 h-5 text-white fill-white/20" />
            <span className="absolute top-0 right-0 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300 border-2 border-[#0B132B]"></span>
            </span>
          </div>
          <div className="text-left leading-tight">
            <span className="block text-[10px] uppercase tracking-[0.15em] text-emerald-400 font-extrabold">
              24/7 Live Support
            </span>
            <span className="font-heading block text-sm font-extrabold text-white">
              WhatsApp Desk
            </span>
          </div>
        </a>

        {/* Mobile Ultra-Pro Floating Dock (Call + WhatsApp) */}
        <div className="fixed bottom-3 inset-x-3 z-50 md:hidden grid grid-cols-2 gap-2.5 bg-[#0B132B]/95 backdrop-blur-xl p-2 rounded-2xl border border-amber-400/40 shadow-[0_12px_35px_rgba(11,19,43,0.65)]">
          <a
            href={`tel:${siteConfig.phone.replace(/-/g, "")}`}
            className="btn-shimmer flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-heading font-extrabold text-sm shadow-lg active:scale-95 transition"
          >
            <PhoneCall className="w-4 h-4 stroke-[2.5]" />
            <span>Call Now</span>
          </a>

          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
              siteConfig.brandName,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-heading font-extrabold text-sm shadow-lg active:scale-95 transition"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </Router>
  );
}

export default App;

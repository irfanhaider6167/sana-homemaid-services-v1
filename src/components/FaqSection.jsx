import React, { useState, useEffect } from "react";
import { seoFaqs, siteConfig } from "../data/siteData";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  // Inject Google FAQPage JSON-LD Schema automatically
  useEffect(() => {
    const scriptId = "faq-page-jsonld";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: seoFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });

    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, []);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Columns: Sticky Support Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-800">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>Client Guidelines & Policies</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B132B] leading-tight">
              Frequently Asked Questions
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Clear answers about CNIC verification, replacement terms, duty
              shifts, and placement timelines in {siteConfig.region}.
            </p>

            {/* Quick Help Box */}
            <div className="bg-[#0B132B] text-white rounded-3xl p-6 border border-amber-500/30 shadow-xl space-y-4">
              <span className="block text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Still Have a Question?
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Speak directly with our Islamabad placement coordinator for
                custom staffing requirements.
              </p>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <a
                  href={`tel:${siteConfig.phone.replace(/-/g, "")}`}
                  className="btn-shimmer flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-heading font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {siteConfig.phone}</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
                    siteConfig.brandName,
                  )},%20mujhe%20staff%20hiring%20k%20baray%20main%20maloomat%20chahiye.`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shimmer flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-white font-heading font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Accordion List */}
          <div className="lg:col-span-8 space-y-3.5">
            {seoFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-[#FAF9F6] border-amber-500/60 shadow-md"
                      : "bg-white border-stone-200 hover:border-amber-400/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <span className="font-heading text-base sm:text-lg font-bold text-[#0B132B] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0B132B] text-amber-400"
                          : "bg-stone-100 text-slate-600"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-stone-200/60">
                      <div className="pt-3.5">{faq.answer}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

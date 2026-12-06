import React from "react";
import { MapPin } from "lucide-react";

const areas = [
  "F-6, F-7, F-8, F-10, F-11 Islamabad",
  "G-6, G-7, G-8, G-9, G-10, G-11, G-13, G-15",
  "E-7, E-11, D-12, I-8, I-9, I-10 Islamabad",
  "DHA Phase 1, 2, 3, 4 & 5 Islamabad/Rawalpindi",
  "Bahria Town Phase 1 to 8 & Bahria Enclave",
  "Bani Gala, Chak Shahzad & Park View City",
  "Gulberg Greens & PWD Housing Society",
  "Satellite Town, Chaklala Scheme III & Askari 1-14",
];

const ServiceAreas = () => {
  return (
    <section id="areas" className="py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-700 font-bold uppercase tracking-[0.15em] text-xs">
            Twin Cities Coverage
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B132B] mt-2">
            Sectors & Societies We Serve
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area) => (
            <div
              key={area}
              className="flex items-start gap-3 bg-white p-4 rounded-xl border border-stone-200/90 hover:border-amber-500/50 shadow-sm transition"
            >
              <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-800">
                {area}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;

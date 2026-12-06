import React, { useState } from "react";
import { Link } from "react-router-dom";
import { servicesData } from "../data/siteData";
import {
  HeartHandshake,
  Stethoscope,
  Home,
  Sparkles,
  Utensils,
  Baby,
  Heart,
  Puzzle,
  HandHelping,
  Car,
  Brush,
  ArrowUpRight,
  Check,
  ShieldCheck,
} from "lucide-react";

const iconMap = {
  "elder-care-senior-support": HeartHandshake,
  "patient-care-home-nursing": Stethoscope,
  "home-care-services": Home,
  "verified-house-maid": Sparkles,
  "house-cook-chef": Utensils,
  "babysitter-nanny": Baby,
  "newborn-baby-care-services": Heart,
  "special-needs-child-care": Puzzle,
  "helper-services": HandHelping,
  "driver-services": Car,
  "deep-clean-services": Brush,
};

const Services = ({ whatsapp }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Housekeeping",
    "Medical Care",
    "Senior Care",
    "Child Care",
    "Infant Care",
    "Culinary",
    "Transport",
    "Deep Cleaning",
  ];

  const filteredServices =
    selectedCategory === "All"
      ? servicesData
      : servicesData.filter((item) => item.category === selectedCategory);

  return (
    <section id="services" className="py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-2xl">
            <span className="text-amber-700 font-bold uppercase tracking-[0.15em] text-xs">
              11 Specialized Home & Care Services
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B132B] mt-2">
              Verified Staffing & Salary Packages
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Click any service card to view full job responsibilities, salary
            packages, and booking options in Islamabad & Rawalpindi.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === cat
                  ? "bg-[#0B132B] text-amber-400 border-[#0B132B] shadow-md"
                  : "bg-white text-slate-700 border-stone-200 hover:border-amber-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clickable Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((item) => {
            const IconComponent = iconMap[item.id] || Home;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-stone-200/90 hover:border-amber-500/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Clickable Top & Body Area */}
                <Link to={`/services/${item.slug}`} className="block flex-grow">
                  <div className="relative h-52 w-full overflow-hidden bg-[#0B132B]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-[#0B132B]/20 to-transparent" />

                    <span className="absolute top-3.5 left-3.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-[#0B132B]/85 backdrop-blur-md border border-amber-500/30 px-3 py-1 rounded-full">
                      {item.category}
                    </span>

                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 text-[10px] font-bold text-white bg-emerald-600/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      CNIC Verified
                    </span>

                    <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-[#0B132B] border border-amber-400/50 text-amber-400 flex items-center justify-center shadow-lg group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 pb-2">
                    <h3 className="font-heading text-xl font-bold text-[#0B132B] group-hover:text-amber-700 transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {item.shortDesc}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                      {item.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>

                {/* Salary Packages + Dual Action Footer */}
                <div className="p-6 pt-3 border-t border-stone-100 space-y-3">
                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-200/70 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">
                        Full-Day / Session:
                      </span>
                      <span className="font-bold text-[#0B132B]">
                        {item.salaryPackage.fullDay}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">
                        24/7 Live-In:
                      </span>
                      <span className="font-bold text-amber-700">
                        {item.salaryPackage.liveIn}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to={`/services/${item.slug}`}
                      className="inline-flex items-center justify-center gap-1 bg-stone-100 hover:bg-stone-200 text-[#0B132B] text-xs font-extrabold py-3 rounded-xl transition-colors"
                    >
                      View Details
                    </Link>
                    <a
                      href={`https://wa.me/${whatsapp}?text=Assalam-o-Alaikum%20Sana%20Home%20Maid%20Services%20Islamabad,%20I%20want%20details%20for%20${encodeURIComponent(
                        item.title,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 bg-[#0B132B] hover:bg-amber-600 text-amber-400 hover:text-white text-xs font-bold py-3 rounded-xl transition-colors"
                    >
                      Book Now <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

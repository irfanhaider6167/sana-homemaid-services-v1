import React, { useState } from "react";
import { Link } from "react-router-dom";
import { servicesData, siteConfig } from "../data/siteData";
import UltraActionButtons from "./UltraActionButtons";
import {
  ShieldCheck,
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  ArrowRight,
  ArrowUpRight,
  Users,
  CalendarCheck,
  BadgeCheck,
} from "lucide-react";

const Hero = ({ phone, whatsapp }) => {
  const activePhone = phone || siteConfig.phone;
  const activeWhatsapp = whatsapp || siteConfig.whatsapp;

  // Featured top 6 services from siteData for interactive Hero switcher
  const featuredServices = servicesData.slice(0, 6);
  const [selectedId, setSelectedId] = useState(
    featuredServices[3]?.id || featuredServices[0]?.id,
  );
  const [selectedShift, setSelectedShift] = useState("24/7 Live-In");
  const [clientName, setClientName] = useState("");
  const [sector, setSector] = useState("");

  const activeService =
    servicesData.find((s) => s.id === selectedId) || servicesData[0];

  const handleQuickDispatch = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${siteConfig.brandName}!%0A*Client Name:* ${
      clientName || "Client"
    }%0A*Sector/Area:* ${
      sector || "Islamabad"
    }%0A*Required Staff:* ${activeService.title}%0A*Duty Timing:* ${selectedShift}`;
    window.open(`https://wa.me/${activeWhatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative bg-[#FAF9F6] pt-5 pb-16 sm:pt-8 sm:pb-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Executive Navy Frame */}
        <div className="hero-grid-bg rounded-[32px] sm:rounded-[44px] px-6 py-11 sm:px-12 sm:py-16 lg:py-20 text-white relative overflow-hidden shadow-2xl border border-amber-500/30">
          {/* Ambient Luxury Lighting */}
          <div className="pointer-events-none absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full bg-amber-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* LEFT 7 COLUMNS: Editorial Copy + Interactive Category Switcher */}
            <div className="lg:col-span-7 space-y-6">
              {/* Top Authority Pill */}
              <div className="inline-flex flex-wrap items-center gap-2.5 bg-white/[0.07] backdrop-blur-md border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  {siteConfig.region}
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  CNIC-Verified Staff Ready for Dispatch
                </span>
              </div>

              {/* High-Contrast Headline */}
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight">
                Executive Home Maids, Cooks &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500">
                  Care Specialists
                </span>{" "}
                in Islamabad
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                Dependable, background-verified domestic staff and home nursing
                attendants for families in{" "}
                <span className="text-white font-semibold">
                  F, G, E, I Sectors, DHA & Bahria Town
                </span>
                —with direct interviews and replacement support.
              </p>

              {/* Interactive Category Switcher (Syncs Right Visual Card + Bottom Form) */}
              <div className="pt-1">
                <div className="flex items-center justify-between max-w-xl mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                    Select Category to Preview Package:
                  </span>
                  <Link
                    to="/#services"
                    className="text-[11px] font-bold text-slate-300 hover:text-amber-300 transition"
                  >
                    All {servicesData.length} Services →
                  </Link>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featuredServices.map((srv) => {
                    const isSelected = srv.id === activeService.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setSelectedId(srv.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                          isSelected
                            ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/25 scale-[1.03]"
                            : "bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border-white/15"
                        }`}
                      >
                        {srv.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dual Executive Action Buttons */}
              <div className="pt-2 max-w-2xl">
                <UltraActionButtons
                  phone={activePhone}
                  whatsapp={activeWhatsapp}
                  serviceName={activeService.title}
                  shift={selectedShift}
                />
              </div>
            </div>

            {/* RIGHT 5 COLUMNS: Dynamic Live Service Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Ambient Gold Back-Glow */}
                <div className="hidden sm:block absolute -inset-1.5 bg-gradient-to-tr from-amber-500/35 via-amber-300/10 to-emerald-400/25 rounded-[30px] blur-md" />

                {/* Main Preview Card */}
                <div className="relative rounded-3xl overflow-hidden border border-amber-400/40 bg-[#111B36] shadow-2xl">
                  {/* Dynamic Service Photo */}
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      key={activeService.id}
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      className="w-full h-full object-cover object-center transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111B36] via-[#0B132B]/35 to-transparent" />

                    {/* Top Left Category Tag */}
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-[#0B132B]/90 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full">
                      <BadgeCheck className="w-3.5 h-3.5 text-amber-400" />
                      {activeService.category}
                    </span>

                    {/* Top Right Verified Tag */}
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 bg-emerald-600/95 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      CNIC Checked
                    </span>

                    {/* Bottom Title Overlay */}
                    <div className="absolute bottom-3 left-5 right-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Selected Package Preview
                      </span>
                      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white leading-snug">
                        {activeService.title}
                      </h2>
                    </div>
                  </div>

                  {/* Card Footer: Live Salary Range + View Detail Page Link */}
                  <div className="p-5 sm:p-6 bg-[#111B36] space-y-4">
                    <div className="grid grid-cols-2 gap-3 bg-white/[0.05] border border-white/10 rounded-2xl p-3.5">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          Full-Day / Session
                        </span>
                        <span className="block text-xs sm:text-sm font-extrabold text-white mt-0.5">
                          {activeService.salaryPackage.fullDay}
                        </span>
                      </div>
                      <div className="border-l border-white/10 pl-3">
                        <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                          24/7 Live-In
                        </span>
                        <span className="block text-xs sm:text-sm font-extrabold text-amber-300 mt-0.5">
                          {activeService.salaryPackage.liveIn}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>24-Hr Placement</span>
                      </div>

                      <Link
                        to={`/services/${activeService.slug}`}
                        className="inline-flex items-center gap-1.5 bg-amber-400/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-400/40 text-xs font-extrabold px-4 py-2 rounded-xl transition-all"
                      >
                        Full Service Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Floating Replacement Guarantee Pill */}
                <div className="hidden sm:flex items-center gap-2.5 bg-white text-[#0B132B] px-4 py-2.5 rounded-2xl shadow-xl border border-stone-200 absolute -top-4 -left-5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-heading block text-xs font-extrabold leading-none">
                      Replacement Policy
                    </span>
                    <span className="block text-[10px] text-slate-500 mt-0.5">
                      Written Agreement Terms
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Horizontal Quick-Dispatch Bar */}
        <div className="relative z-20 -mt-8 sm:-mt-10 mx-2 sm:mx-6 lg:mx-10">
          <form
            onSubmit={handleQuickDispatch}
            className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-stone-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            {/* Name */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Your Name
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-amber-600 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Mahmood"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:outline-none text-sm font-medium"
                />
              </div>
            </div>

            {/* Sector */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Islamabad / Rwp Sector
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-amber-600 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. F-10, G-11, DHA 2"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:border-amber-500 focus:outline-none text-sm font-medium"
                />
              </div>
            </div>

            {/* All 11 Services Synced Dropdown */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Staff Category
              </label>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full px-3 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:outline-none text-sm font-bold text-[#0B132B]"
              >
                {servicesData.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Duty Shift */}
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Duty Timing
              </label>
              <div className="relative">
                <CalendarCheck className="w-4 h-4 text-amber-600 absolute left-3 top-3.5 pointer-events-none" />
                <select
                  value={selectedShift}
                  onChange={(e) => setSelectedShift(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:outline-none text-sm font-bold text-[#0B132B]"
                >
                  <option>24/7 Live-In</option>
                  <option>Full Day (8-12 Hrs)</option>
                  <option>Part-Time / Session</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="btn-shimmer w-full bg-[#0B132B] hover:bg-amber-600 text-amber-400 hover:text-white font-heading font-extrabold py-3.5 px-4 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Bottom Trust Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 text-xs text-slate-600 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              CNIC Copy & Family Guarantor Verified
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Direct Interview Before Hiring
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Serving All Sectors of {siteConfig.region}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

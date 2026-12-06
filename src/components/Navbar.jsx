import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteConfig, servicesData } from "../data/siteData";
import {
  PhoneCall,
  MessageCircle,
  Menu,
  X,
  Award,
  ShieldCheck,
  Clock,
  ChevronDown,
  Home,
  Utensils,
  Baby,
  HeartPulse,
  Car,
  HeartHandshake,
  Sparkles,
  Brush,
  Stethoscope,
  Puzzle,
  HandHelping,
} from "lucide-react";

const iconMap = {
  "elder-care-senior-support": HeartHandshake,
  "patient-care-home-nursing": Stethoscope,
  "home-care-services": Home,
  "verified-house-maid": Sparkles,
  "house-cook-chef": Utensils,
  "babysitter-nanny": Baby,
  "newborn-baby-care-services": HeartPulse,
  "special-needs-child-care": Puzzle,
  "helper-services": HandHelping,
  "driver-services": Car,
  "deep-clean-services": Brush,
};

const Navbar = ({ phone, whatsapp }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  // Fallback to siteConfig if props are not passed
  const activePhone = phone || siteConfig.phone;
  const activeWhatsapp = whatsapp || siteConfig.whatsapp;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer & dropdown on route change
  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/#services", hasDropdown: true },
    { name: "Verification", to: "/#why-us" },
    { name: "Islamabad Sectors", to: "/#areas" },
    { name: "Contact", to: "/#contact" },
  ];

  const isLinkActive = (to) => {
    if (to === "/") {
      return location.pathname === "/" && !location.hash;
    }
    if (to === "/#services") {
      return (
        location.hash === "#services" ||
        location.pathname.startsWith("/services/")
      );
    }
    return `/${location.hash}` === to;
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Executive Utility Bar */}
      <div
        className={`bg-[#0B132B] text-slate-300 text-xs border-b border-amber-500/20 transition-all duration-300 overflow-hidden ${
          scrolled
            ? "max-h-0 opacity-0 py-0 border-none"
            : "max-h-12 opacity-100 py-2 px-4"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              CNIC & Family Guarantor Verified Staff
            </span>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              {siteConfig.workingHours}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-slate-400">
              {siteConfig.region} Desk:
            </span>
            <a
              href={`tel:${activePhone.replace(/-/g, "")}`}
              className="font-bold text-amber-400 hover:text-amber-300 tracking-wide transition"
            >
              {activePhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-slate-900/5 border-stone-200/90 py-2.5"
            : "bg-white border-stone-200 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Executive Monogram Logo */}
            {/* Executive Official Circular Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-amber-500/70 bg-white shadow-md group-hover:scale-105 transition-transform">
                <picture>
                  <source srcSet={siteConfig.logo} type="image/webp" />
                  <img
                    src={siteConfig.logoFallback}
                    alt={siteConfig.brandName}
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <span className="font-heading block text-base sm:text-lg font-extrabold text-[#0B132B] tracking-tight leading-none uppercase">
                  {siteConfig.shortName}
                </span>
                <span className="block text-[10px] sm:text-[11px] font-bold text-amber-700 tracking-[0.18em] uppercase mt-1">
                  {siteConfig.city} • Est. {siteConfig.estYear}
                </span>
              </div>
            </Link>

            {/* Desktop Pill Navigation */}
            <nav className="desktop-nav items-center bg-stone-100/90 p-1.5 rounded-2xl border border-stone-200/80">
              {navLinks.map((link) => {
                const active = isLinkActive(link.to);

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <Link
                        to={link.to}
                        className={`inline-flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                          active
                            ? "bg-white text-[#0B132B] shadow-sm font-bold"
                            : "text-slate-600 hover:text-[#0B132B]"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180 text-amber-600" : ""
                          }`}
                        />
                      </Link>

                      {/* Mega Dropdown Card Pulls Directly from servicesData */}
                      {dropdownOpen && (
                        <div className="absolute left-0 top-full pt-3 w-[560px] z-50">
                          <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 p-4">
                            <div className="grid grid-cols-2 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
                              {servicesData.map((srv) => {
                                const Icon = iconMap[srv.id] || Home;
                                return (
                                  <Link
                                    key={srv.id}
                                    to={`/services/${srv.slug}`}
                                    onClick={() => setDropdownOpen(false)}
                                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition group/item"
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-[#0B132B] text-amber-400 group-hover/item:bg-amber-600 group-hover/item:text-white flex items-center justify-center shrink-0 transition-colors">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <span className="block text-xs font-bold text-[#0B132B] group-hover/item:text-amber-700 leading-snug">
                                        {srv.title}
                                      </span>
                                      <span className="block text-[11px] text-slate-500 mt-0.5">
                                        {srv.salaryPackage.liveIn}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between px-2">
                              <span className="text-[11px] text-slate-500 font-medium">
                                {servicesData.length} Verified Staffing
                                Categories
                              </span>
                              <Link
                                to="/#services"
                                onClick={() => setDropdownOpen(false)}
                                className="text-xs font-extrabold text-amber-700 hover:text-[#0B132B]"
                              >
                                View All Services →
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.to}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      active
                        ? "bg-white text-[#0B132B] shadow-sm font-bold"
                        : "text-slate-600 hover:text-[#0B132B]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Pro Action Cluster */}
            <div className="desktop-nav items-center gap-2.5 shrink-0">
              <a
                href={`https://wa.me/${activeWhatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
                  siteConfig.brandName,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-white text-xs font-extrabold px-4 py-3 rounded-xl shadow-md shadow-emerald-600/20 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${activePhone.replace(/-/g, "")}`}
                className="btn-shimmer group flex items-center gap-3 bg-[#0B132B] hover:bg-[#16213E] text-white px-4 py-2 rounded-xl border border-amber-500/40 shadow-md hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-amber-400">
                    24/7 Helpline
                  </span>
                  <span className="font-heading block text-xs sm:text-sm font-extrabold tracking-tight">
                    {activePhone}
                  </span>
                </div>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="mobile-menu-btn">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="p-2.5 rounded-xl bg-stone-100 text-[#0B132B] hover:bg-amber-50 border border-stone-200 transition"
                aria-label="Toggle Menu"
              >
                {open ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {open && (
          <div className="bg-white border-t border-stone-200 px-4 pt-4 pb-6 space-y-3 shadow-2xl">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const active = isLinkActive(link.to);
                return (
                  <Link
                    key={link.name}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`block py-2.5 px-3.5 rounded-xl text-base font-bold transition ${
                      active
                        ? "bg-[#0B132B] text-amber-400"
                        : "text-slate-800 hover:bg-amber-50 hover:text-amber-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Direct Service Detail Shortcuts from servicesData */}
            <div className="pt-2 border-t border-stone-100">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
                Staffing Services ({servicesData.length})
              </span>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {servicesData.map((srv) => (
                  <Link
                    key={srv.id}
                    to={`/services/${srv.slug}`}
                    onClick={() => setOpen(false)}
                    className="text-xs font-semibold text-slate-700 bg-stone-50 border border-stone-200/80 px-3 py-2 rounded-lg hover:border-amber-500 truncate"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={`tel:${activePhone.replace(/-/g, "")}`}
                className="flex items-center justify-center gap-2 bg-[#0B132B] text-amber-400 border border-amber-500/40 font-bold py-3 rounded-xl shadow"
              >
                <PhoneCall className="w-4 h-4" />
                {activePhone}
              </a>
              <a
                href={`https://wa.me/${activeWhatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
                  siteConfig.brandName,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-xl shadow"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

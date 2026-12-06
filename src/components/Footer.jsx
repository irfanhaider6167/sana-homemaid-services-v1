import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { siteConfig, servicesData } from "../data/siteData";

const Footer = ({ phone, whatsapp }) => {
  const activePhone = phone || siteConfig.phone;
  const activeWhatsapp = whatsapp || siteConfig.whatsapp;
  const footerServices = servicesData.slice(0, 5);

  return (
    <footer
      id="contact"
      className="bg-[#0B132B] text-slate-300 pt-16 pb-24 md:pb-10 border-t border-amber-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-400/60 bg-white shadow-lg shrink-0">
                <picture>
                  <source srcSet={siteConfig.logo} type="image/webp" />
                  <img
                    src={siteConfig.logoFallback}
                    alt={siteConfig.brandName}
                    className="w-full h-full object-cover scale-105"
                  />
                </picture>
              </div>
              <div>
                <span className="font-heading block text-lg font-extrabold text-white leading-tight">
                  {siteConfig.brandName}
                </span>
                <span className="block text-xs font-semibold text-amber-400 mt-0.5">
                  Est. {siteConfig.estYear} • {siteConfig.region}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Islamabad’s trusted domestic staffing agency providing
              CNIC-verified house maids, cooks, babysitters, patient caregivers,
              and household staff with replacement support.
            </p>
          </div>

          {/* Dynamic Services Links */}
          <div>
            <h4 className="font-heading text-white font-bold mb-4 uppercase tracking-wider text-xs">
              Staffing Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerServices.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>
                      {srv.title} in {siteConfig.city}
                    </span>
                  </Link>
                </li>
              ))}
              {servicesData.length > 5 && (
                <li className="pt-1.5">
                  <Link
                    to="/#services"
                    className="text-xs text-amber-500 hover:text-amber-400 font-bold tracking-wider uppercase"
                  >
                    View All {servicesData.length} Services →
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact, Address & Hours */}
          <div>
            <h4 className="font-heading text-white font-bold mb-4 uppercase tracking-wider text-xs">
              {siteConfig.city} Booking Desk
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-slate-400">
                  {siteConfig.hoursDisplay}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  href={`tel:${activePhone.replace(/-/g, "")}`}
                  className="text-slate-300 hover:text-amber-400 font-bold transition-colors"
                >
                  {activePhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${activeWhatsapp}?text=Assalam-o-Alaikum%20${encodeURIComponent(
                    siteConfig.brandName,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-[#25D366] font-bold transition-colors"
                >
                  WhatsApp Direct Support (24/7)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {siteConfig.brandName} •{" "}
          {siteConfig.address}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

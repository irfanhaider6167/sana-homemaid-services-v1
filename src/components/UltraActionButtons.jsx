import React from "react";
import { PhoneCall, MessageCircle, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "../data/siteData";

const UltraActionButtons = ({
  phone = siteConfig.phone,
  whatsapp = siteConfig.whatsapp,
  serviceName = "",
  shift = "",
  layout = "row", // "row" | "stack"
}) => {
  const cleanPhone = phone.replace(/-/g, "");
  const customMessage = serviceName
    ? `Assalam-o-Alaikum ${siteConfig.brandName}, mujhe ${serviceName}${
        shift ? ` (${shift})` : ""
      } ki details chahiye.`
    : `Assalam-o-Alaikum ${siteConfig.brandName}, mujhe verified home staff ki details chahiye.`;

  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    customMessage,
  )}`;

  return (
    <div
      className={`grid gap-4 ${
        layout === "stack" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
      }`}
    >
      {/* 1. ULTRA CALL BUTTON (Metallic Champagne Gold + Dark Executive Core) */}
      <a
        href={`tel:${cleanPhone}`}
        className="btn-call-ultra btn-shimmer group relative flex items-center justify-between gap-4 rounded-2xl p-[1.5px] bg-gradient-to-r from-amber-300 via-amber-500 to-yellow-600 shadow-xl shadow-amber-950/35 hover:-translate-y-1 active:scale-[0.98] transition-all duration-200"
      >
        <div className="w-full h-full flex items-center justify-between gap-3.5 rounded-[14.5px] bg-gradient-to-br from-[#0F172A] via-[#0B132B] to-[#16213E] group-hover:from-[#16213E] group-hover:to-[#0B132B] px-5 py-3.5 transition-colors">
          <div className="flex items-center gap-3.5">
            {/* Animated Phone Ring Icon */}
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/30 group-hover:rotate-12 group-hover:scale-105 transition-transform">
              <PhoneCall className="w-5 h-5 stroke-[2.5]" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white border-2 border-[#0B132B]" />
            </div>

            <div className="text-left">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
                <Sparkles className="w-3 h-3" />
                Direct 24/7 Helpline
              </span>
              <span className="font-heading block text-base sm:text-lg font-extrabold text-white tracking-tight mt-0.5">
                {phone}
              </span>
            </div>
          </div>

          <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-amber-400 text-amber-400 group-hover:text-slate-950 flex items-center justify-center transition-colors shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </a>

      {/* 2. ULTRA WHATSAPP BUTTON (Emerald Glass + Live Online Radar) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-whatsapp-ultra btn-shimmer group relative flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#25D366] via-[#1EBE5D] to-[#128C7E] hover:from-[#28e06d] hover:to-[#159e8e] px-5 py-4 text-white shadow-xl shadow-emerald-950/35 hover:-translate-y-1 active:scale-[0.98] transition-all duration-200 border border-emerald-300/40"
      >
        <div className="flex items-center gap-3.5">
          {/* Live Online Pulse Badge */}
          <div className="relative w-12 h-12 rounded-xl bg-white text-[#128C7E] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
            <MessageCircle className="w-6 h-6 fill-[#25D366]/20 stroke-[2.3]" />
            <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-90"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
            </span>
          </div>

          <div className="text-left">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-100">
              Online Now • Instant Reply
            </span>
            <span className="font-heading block text-base sm:text-lg font-extrabold text-white tracking-tight mt-0.5">
              WhatsApp Chat
            </span>
          </div>
        </div>

        <div className="w-8 h-8 rounded-full bg-black/15 group-hover:bg-white text-white group-hover:text-[#128C7E] flex items-center justify-center transition-colors shrink-0">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </a>
    </div>
  );
};

export default UltraActionButtons;

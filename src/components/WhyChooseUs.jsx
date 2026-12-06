import React from "react";
import { ShieldCheck, RefreshCw, Clock, FileCheck2 } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "CNIC & Family Guarantor Check",
    desc: "We verify original CNICs, permanent hometown addresses, and blood-relative guarantors before registering any worker.",
    icon: ShieldCheck,
  },
  {
    num: "02",
    title: "Skill & Hygiene Screening",
    desc: "Candidates are interviewed for household etiquette, cooking/cleaning standards, and childcare experience.",
    icon: FileCheck2,
  },
  {
    num: "03",
    title: "Same-Day / 24-Hr Dispatch",
    desc: "We shortlist matching profiles and arrange direct interviews at your Islamabad or Rawalpindi residence within 24 hours.",
    icon: Clock,
  },
  {
    num: "04",
    title: "Free Replacement Policy",
    desc: "If a staff member does not meet your expectations, we provide a prompt replacement at no additional agency charge.",
    icon: RefreshCw,
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-amber-700 font-bold uppercase tracking-[0.15em] text-xs">
            Our Quality Standard
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B132B] mt-2">
            4-Step Verification & Placement Protocol
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative p-7 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 hover:border-amber-500/50 transition"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0B132B] text-amber-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-heading text-3xl font-extrabold text-stone-200">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0B132B] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

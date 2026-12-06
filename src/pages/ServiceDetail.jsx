import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { servicesData, siteConfig, serviceAreas } from "../data/siteData";
import SEOHead from "../components/SEOHead";
import UltraActionButtons from "../components/UltraActionButtons";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Award,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const service = servicesData.find((item) => item.slug === slug);

  const [clientName, setClientName] = useState("");
  const [sector, setSector] = useState("");
  const [shift, setShift] = useState("24/7 Live-In");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#FAF9F6] px-4 text-center">
        <SEOHead
          title={`Service Not Found | ${siteConfig.brandName}`}
          description="The requested staffing service page does not exist."
          canonicalPath={`/services/${slug || ""}`}
        />
        <h1 className="font-heading text-3xl font-extrabold text-[#0B132B] mb-3">
          Service Not Found
        </h1>
        <p className="text-slate-600 mb-6">
          The requested staffing service page does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#0B132B] text-amber-400 font-bold px-6 py-3 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  // Relevant Services Logic from siteData
  const sameCategory = servicesData.filter(
    (item) => item.category === service.category && item.id !== service.id,
  );
  const otherServices = servicesData.filter(
    (item) => item.category !== service.category && item.id !== service.id,
  );
  const relevantServices = [...sameCategory, ...otherServices].slice(0, 3);

  const handleDetailBooking = (e) => {
    e.preventDefault();
    const msg = `Assalam-o-Alaikum ${siteConfig.brandName}!%0A*Service:* ${service.title}%0A*Client Name:* ${clientName}%0A*Sector/Area:* ${sector}%0A*Shift:* ${shift}`;
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${msg}`, "_blank");
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Dynamic Per-Service SEO Meta Tags & JSON-LD Schema */}
      <SEOHead
        title={service.seo.metaTitle}
        description={service.seo.metaDescription}
        keywords={service.seo.keywords}
        canonicalPath={`/services/${service.slug}`}
        image={service.image}
        serviceSchema={service}
      />

      {/* Top Breadcrumb & Hero Banner */}
      <section className="hero-grid-bg text-white py-12 sm:py-16 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button & Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 bg-white/5 border border-white/10 px-4 py-2 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Services
            </button>

            <div className="text-xs text-slate-400 flex items-center gap-2">
              <Link to="/" className="hover:text-amber-400">
                Home
              </Link>
              <span>/</span>
              <span className="text-amber-400 font-semibold">
                {service.category}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {service.category} • {siteConfig.region}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight">
                {service.title} in {siteConfig.city}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {service.shortDesc}
              </p>

              {/* Ultra-Pro Call & WhatsApp Buttons */}
              <div className="pt-2 max-w-xl">
                <UltraActionButtons
                  phone={siteConfig.phone}
                  whatsapp={siteConfig.whatsapp}
                  serviceName={service.title}
                />
              </div>
            </div>

            {/* Right 5 Columns: Service Image Directly from siteData.js */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/40 shadow-2xl h-72 sm:h-80 w-full bg-[#111B36]">
                <img
                  key={service.slug}
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover object-center block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-bold">
                  <span className="bg-emerald-600 text-white px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow">
                    <ShieldCheck className="w-3.5 h-3.5" /> CNIC Verified Staff
                  </span>
                  <span className="bg-[#0B132B]/90 text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-full">
                    24-Hr Placement
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left 8 Columns: Full Service Details */}
            <div className="lg:col-span-8 space-y-8">
              {/* Overview Box */}
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-stone-200 shadow-sm">
                <h2 className="font-heading text-2xl font-extrabold text-[#0B132B] mb-4">
                  Service Overview & Responsibilities
                </h2>
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  {service.fullDesc}
                </p>

                <h3 className="font-heading text-lg font-bold text-[#0B132B] mb-4">
                  What Is Included in {service.title}:
                </h3>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 bg-[#FAF9F6] p-4 rounded-2xl border border-stone-200/80"
                    >
                      <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-slate-800">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Salary Packages Breakdown */}
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-stone-200 shadow-sm">
                <h2 className="font-heading text-2xl font-extrabold text-[#0B132B] mb-2">
                  Estimated Salary Packages in {siteConfig.city}
                </h2>
                <p className="text-sm text-slate-500 mb-6">
                  Packages vary based on residence size, family members, and
                  candidate experience.
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Day Shift / Session Option
                    </span>
                    <div className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B132B]">
                      {service.salaryPackage.fullDay}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Ideal for 8 to 12 hours daily duty or scheduled sessions.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0B132B] text-white border border-amber-500/40 shadow-lg">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                      24/7 Full-Time Live-In
                    </span>
                    <div className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                      {service.salaryPackage.liveIn}
                    </div>
                    <p className="text-xs text-slate-300 mt-2">
                      Round-the-clock residential availability with verified
                      CNIC record.
                    </p>
                  </div>
                </div>
              </div>

              {/* Verification & Replacement Policy */}
              <div className="bg-white rounded-3xl p-7 sm:p-9 border border-stone-200 shadow-sm">
                <h2 className="font-heading text-xl font-extrabold text-[#0B132B] mb-5">
                  Why Book Through {siteConfig.brandName}?
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70">
                    <ShieldCheck className="w-6 h-6 text-amber-700 mb-2" />
                    <h4 className="font-heading font-bold text-sm text-[#0B132B]">
                      CNIC & Guarantor Check
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Original CNIC copy and family references verified prior to
                      deployment.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70">
                    <Clock className="w-6 h-6 text-amber-700 mb-2" />
                    <h4 className="font-heading font-bold text-sm text-[#0B132B]">
                      24-Hour Arrangement
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Fast candidate shortlisting across all Islamabad &
                      Rawalpindi sectors.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70">
                    <Award className="w-6 h-6 text-amber-700 mb-2" />
                    <h4 className="font-heading font-bold text-sm text-[#0B132B]">
                      Replacement Support
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Prompt staff replacement within the agreement period if
                      required.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Sticky Direct Booking Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="bg-white rounded-3xl overflow-hidden border border-amber-500/30 shadow-xl">
                <div className="bg-[#0B132B] px-6 py-5 border-b border-amber-500/30">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    Instant WhatsApp Dispatch
                  </span>
                  <h3 className="font-heading text-lg font-extrabold text-white mt-0.5">
                    Book {service.title}
                  </h3>
                </div>

                <form onSubmit={handleDetailBooking} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-amber-500 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Sector / Society
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. F-10, G-11, DHA Phase 2"
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-amber-500 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                      Duty Schedule
                    </label>
                    <select
                      value={shift}
                      onChange={(e) => setShift(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-amber-500 focus:outline-none text-sm font-semibold"
                    >
                      <option>24/7 Live-In</option>
                      <option>Full Day (8-12 Hrs)</option>
                      <option>Part-Time / Session</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer w-full bg-[#0B132B] hover:bg-amber-600 text-amber-400 hover:text-white font-heading font-extrabold py-3.5 rounded-xl transition shadow-md text-sm"
                  >
                    Send Inquiry on WhatsApp
                  </button>
                </form>
              </div>

              {/* Coverage Mini Card */}
              <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
                <h4 className="font-heading text-sm font-extrabold text-[#0B132B] mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  Available Across Twin Cities
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {serviceAreas.slice(0, 5).map((area) => (
                    <span
                      key={area}
                      className="text-[11px] font-medium bg-stone-100 text-slate-700 px-2.5 py-1 rounded-lg"
                    >
                      {area.split(" ")[0]}
                    </span>
                  ))}
                  <span className="text-[11px] font-bold text-amber-700 px-2 py-1">
                    + All Islamabad & Rawalpindi
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Relevant Services Section at Bottom */}
          <div className="mt-20 pt-14 border-t border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
              <div>
                <span className="text-amber-700 font-bold uppercase tracking-[0.15em] text-xs">
                  Explore Related Staffing
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B132B] mt-1">
                  Relevant Home & Care Services
                </h2>
              </div>
              <Link
                to="/#services"
                className="text-sm font-bold text-amber-700 hover:text-[#0B132B] inline-flex items-center gap-1"
              >
                View All {servicesData.length} Services{" "}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              {relevantServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="group bg-white rounded-2xl border border-stone-200 hover:border-amber-500/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-[#0B132B]">
                      <img
                        src={rel.image}
                        alt={rel.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-[#0B132B]/85 px-2.5 py-1 rounded-full">
                        {rel.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-heading text-lg font-bold text-[#0B132B] group-hover:text-amber-700 transition-colors mb-1.5">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {rel.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0B132B]">
                      {rel.salaryPackage.liveIn}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 group-hover:translate-x-0.5 transition-transform">
                      View Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

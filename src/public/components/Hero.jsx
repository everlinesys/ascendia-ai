import { MdWhatsapp } from "react-icons/md";
import { useBranding } from "../../shared/hooks/useBranding";
import { useState } from "react";

export default function Hero() {
  const brand = useBranding();
  const [open, setOpen] = useState(true);
  const whatsappNumber = brand.contact?.whatsapp;

  const openWhatsApp = () => {
    const text = `Hello ${brand.siteName}, I want to know more about your courses.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section className={`${brand.theme.layout.container} relative overflow-hidden`}>
      <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center p-6 md:p-16">
        
        {/* LEFT COLUMN: CONTENT */}
        <div className="space-y-6 text-center md:text-left" data-aos="fade-right">
          
          {/* Top Image Stack (Mobile Only) */}
          <div className="relative block md:hidden max-w-[280px] mx-auto aspect-[4/5] mb-6">
            <div 
              className={`absolute inset-0 transform translate-x-3 translate-y-3 opacity-20 ${brand.theme.shape?.radius || "rounded-2xl"}`}
              style={{ backgroundColor: brand.colors.primary }}
            />
            {brand.hero?.image ? (
              <img
                src={brand.hero.image}
                alt={brand.siteName}
                className={`relative z-10 w-full h-full object-cover shadow-md ${brand.theme.shape?.radius || "rounded-2xl"}`}
              />
            ) : (
              <div className={`relative z-10 w-full h-full ${brand.theme.layout.panel} flex items-center justify-center ${brand.theme.shape?.radius || "rounded-2xl"}`}>
                <span className="text-white/20 font-black text-4xl uppercase -rotate-12 select-none">Learn</span>
              </div>
            )}
          </div>

          {/* Live Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-3 py-1.5 ${brand.theme.layout.panel} ${brand.theme.shape?.radius || ""}`}
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: brand.colors.primary }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: brand.colors.accent }}
              />
            </span>
            <span className={`text-[10px] uppercase tracking-widest font-semibold ${brand.theme.text?.label || ""}`}>
              Live Learning Portal
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-extrabold leading-[1.1] tracking-tight">
            {brand.hero?.title || "Welcome to eLearn"}
          </h1>

          {/* Subtitle (Hidden on Desktop/Tablet breakout, purely responsive) */}
          <p className={`hidden md:block opacity-80 max-w-lg text-lg md:text-xl ${brand.theme.text?.body || ""}`}>
            {brand.hero?.subtitle || "Practical courses for real growth."}
          </p>

          {/* CTA Row with primary and new contact sub-button */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="#courses"
              className={`group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-black text-sm tracking-wide transition-all duration-300 active:scale-95 shadow-lg ${brand.theme.button.primary} ${brand.theme.shape?.radius || ""}`}
              style={{ background: brand.colors.primary, color: "white" }}
            >
              <span className="flex items-center gap-2">
                Browse Courses
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>

            <a
              href="/contact"
              className={`w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 font-bold text-sm tracking-wide transition-all duration-200 border-2 border-transparent hover:opacity-80 active:scale-95 ${brand.theme.shape?.radius || ""}`}
              style={{ color: brand.colors.primary }}
            >
              Contact Us
            </a>
          </div>

          {/* Student Count */}
          <div className="text-xs font-bold opacity-60 uppercase tracking-wider">
            {brand.students} Students Enrolled
          </div>
        </div>

        {/* RIGHT COLUMN: IMAGE (Desktop Only) */}
        <div className="relative hidden md:block group max-w-md mx-auto w-full" data-aos="fade-left">
          {/* Styled Shape Background Layer */}
          <div 
            className={`absolute inset-0 transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 ${brand.theme.shape?.radius || "rounded-3xl"}`}
            style={{ backgroundColor: brand.colors.primary, opacity: 0.15 }}
          />
          
          {brand.hero?.image ? (
            <img
              src={brand.hero.image}
              alt="Learning Desktop"
              className={`relative z-10 object-cover aspect-[4/5] w-full shadow-xl transition-transform duration-300 group-hover:-translate-y-1 ${brand.theme.shape?.radius || "rounded-3xl"}`}
            />
          ) : (
            <div className={`relative z-10 aspect-[4/3] w-full flex items-center justify-center ${brand.theme.layout.panel} ${brand.theme.shape?.radius || "rounded-3xl"}`}>
              <div className="text-white/10 font-black text-7xl uppercase -rotate-12 select-none tracking-tighter">
                Learn
              </div>
            </div>
          )}
        </div>

      </div>

      {/* WHATSAPP CONTAINER (Kept exactly as it was) */}
      <div className="fixed bottom-6 right-6 z-50">
        {open && (
          <div className="w-72 rounded-2xl shadow-2xl overflow-hidden mb-3" style={{ backgroundColor: "white" }}>
            <div className="px-4 py-3 text-white font-bold bg-emerald-600 flex justify-between items-center">
              {brand.siteName} Support
              <button style={{ background: "none" }} onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="p-4 text-sm text-gray-700 space-y-2">
              <p className="font-semibold">Hi 👋</p>
              <p>Welcome to <span className="font-semibold">{brand.siteName}</span>.</p>
              <p>Have questions about courses or enrollment?</p>
              <p className="text-xs text-gray-500">Our team typically replies instantly on WhatsApp.</p>
            </div>
            <div className="p-3 pt-0">
              <button
                onClick={openWhatsApp}
                className="w-full py-3 text-white font-semibold transition"
                style={{ background: "rgb(5 150 105)", borderRadius: "50px" }}
              >
                <MdWhatsapp className="inline mr-2" size={20} />
                Chat on WhatsApp
              </button>
            </div>
          </div>
        )}

        {!open && (
          <button
            onClick={() => setOpen(!open)}
            className="w-18 h-18 rounded-full flex items-center justify-center text-white shadow-xl"
            style={{ background: "rgb(5 150 105)", color: "white", borderRadius: "40%" }}
          >
            <MdWhatsapp size={28} />
          </button>
        )}
      </div>
    </section>
  );
}
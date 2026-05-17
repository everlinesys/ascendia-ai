import { useBranding } from "../../shared/hooks/useBranding";
import { ArrowRight } from "lucide-react";

export default function AddMoreSections() {
  const brand = useBranding();

  return (
    <section 
      className="relative overflow-hidden py-16 px-6 md:py-24 md:px-16 text-center bg-slate-50"
      data-aos="fade-up"
    >
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Decorative subtle background icon look */}
        <div 
          className="absolute -top-12 -left-12 w-40 h-40 rounded-full opacity-10 pointer-events-none"
          style={{ backgroundColor: brand.colors.primary }}
        />

        {/* Main callout text */}
        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Want to unlock additional modules?
        </h2>

        <p className="text-base md:text-lg text-slate-600 max-w-md mx-auto">
          Subscribe to <span className="font-bold" style={{ color: brand.colors.primary }}>Eduline</span> for More Sections and Full Site experience.
        </p>

        {/* Premium Action Button */}
        <div className="pt-4">
          <button
            className={`inline-flex items-center gap-2 px-8 py-3.5 font-bold text-sm tracking-wide text-white transition-all duration-300 shadow-lg active:scale-95 hover:opacity-90 ${brand.theme.shape?.radius || "rounded-xl"}`}
            style={{ backgroundColor: brand.colors.primary }}
          >
            Unlock Full Experience
            <ArrowRight size={16} />
          </button>
        </div>
        
      </div>
    </section>
  );
}
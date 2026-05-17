import React from "react";
import {
  Brain,
  Cpu,
  GraduationCap,
  Rocket,
  CheckCircle2,
  Globe2,
  Briefcase,
  Code2,
} from "lucide-react";
import { MdWhatsapp } from "react-icons/md";

export default function About() {
  const whatsappUrl = "https://wa.me/917511159575";

  return (
    <div className="bg-[#f7f8fc] text-slate-900 min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative py-24 px-5 md:px-16 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] text-white overflow-hidden">

        {/* Background Shapes */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-0 left-0 w-72 h-72 bg-violet-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-medium mb-8 backdrop-blur-md">
            <Brain size={18} />
            AI & Emerging Technologies
          </div>

          <h1 className="text-4xl md:text-7xl font-black leading-tight tracking-tight max-w-5xl">
            About <span className="text-violet-400">Ascendia AI</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-slate-300 max-w-4xl leading-relaxed">
            Ascendia AI, formerly known as Rectoways InfoSolutions (Pvt) Ltd,
            was established in 2013 with a vision to deliver excellence in
            technology education, software training, internships, and
            professional skill development.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href={whatsappUrl}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 transition-all px-8 py-4 rounded-2xl font-bold shadow-xl"
            >
              <MdWhatsapp size={22} />
              Contact Us
            </a>

            <a
              href="/courses"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition-all px-8 py-4 rounded-2xl font-bold"
            >
              Explore Programs
            </a>

          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 md:px-16 py-24">

        {/* STORY SECTION */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-32">

          <div>
            <div className="inline-flex items-center gap-2 text-violet-600 font-semibold mb-5">
              <Rocket size={18} />
              Our Journey
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
              Building Future-Ready
              <span className="text-violet-600"> Technology Talent</span>
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Since 2013, our organization has empowered students and
              professionals through industry-oriented software training,
              internship programs, and academic project mentoring.
            </p>

            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              As technology rapidly evolves, we transformed into Ascendia AI
              with a strategic focus on Artificial Intelligence, automation,
              and emerging digital technologies.
            </p>

            <div className="space-y-4">
              {[
                "Industry-Aligned AI Training",
                "Hands-On Practical Learning",
                "Professional Internship Programs",
                "Academic Project Mentoring",
                "Future-Focused Skill Development",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <CheckCircle2
                    className="text-violet-600"
                    size={20}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT STATS */}
          <div className="grid grid-cols-2 gap-5">

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <GraduationCap className="text-violet-600 mb-4" size={34} />
              <div className="text-4xl font-black mb-2">2013</div>
              <div className="text-slate-500 text-sm uppercase tracking-wider">
                Established
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <Brain className="text-cyan-600 mb-4" size={34} />
              <div className="text-4xl font-black mb-2">AI</div>
              <div className="text-slate-500 text-sm uppercase tracking-wider">
                Future Technologies
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <Code2 className="text-emerald-600 mb-4" size={34} />
              <div className="text-4xl font-black mb-2">1000+</div>
              <div className="text-slate-500 text-sm uppercase tracking-wider">
                Learners Trained
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <Globe2 className="text-orange-500 mb-4" size={34} />
              <div className="text-4xl font-black mb-2">Global</div>
              <div className="text-slate-500 text-sm uppercase tracking-wider">
                Learning Vision
              </div>
            </div>

          </div>
        </div>

        {/* PROGRAMS */}
        <div className="mb-28">

          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-violet-600 font-semibold mb-4">
              <Cpu size={18} />
              What We Offer
            </div>

            <h3 className="text-4xl font-black mb-4">
              Industry-Focused Learning Programs
            </h3>

            <p className="text-slate-500 text-lg max-w-3xl mx-auto">
              Our programs are carefully designed to match current industry
              demands and future technology trends.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                title: "Artificial Intelligence",
                desc: "AI tools, automation, prompt engineering, and modern AI workflows.",
                icon: Brain,
              },
              {
                title: "Software Development",
                desc: "Practical coding and real-world development training.",
                icon: Code2,
              },
              {
                title: "Internships",
                desc: "Professional internship experiences with mentorship support.",
                icon: Briefcase,
              },
              {
                title: "Academic Projects",
                desc: "Guidance for innovative academic and final-year projects.",
                icon: Rocket,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:-translate-y-1 transition-all duration-300"
              >
                <item.icon
                  className="text-violet-600 mb-5"
                  size={34}
                />

                <h4 className="text-xl font-bold mb-3">
                  {item.title}
                </h4>

                <p className="text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* FOOTER CTA */}
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-violet-600 to-indigo-600 p-10 md:p-16 text-white">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-4xl">
            <h3 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Ready to Build Your Future in AI?
            </h3>

            <p className="text-lg text-violet-100 mb-8 max-w-2xl">
              Join Ascendia AI and gain practical, industry-ready skills in
              Artificial Intelligence and emerging technologies.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href={whatsappUrl}
                className="inline-flex items-center gap-2 bg-white text-violet-700 hover:bg-slate-100 transition-all px-8 py-4 rounded-2xl font-bold"
              >
                <MdWhatsapp size={22} />
                Connect With Us
              </a>

              <a
                href="/courses"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 transition-all px-8 py-4 rounded-2xl font-bold"
              >
                View Programs
              </a>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
import React from "react";
import {
  Baby,
  Microscope,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";

const services = [
  {
    title: "General Checkup",
    description:
      "Thorough oral exams, low-radiation digital X-rays, and gentle ultrasonic cleanings for lasting gum health.",
    icon: Stethoscope,
    iconBg: "bg-[#CCFBF1]/70 text-[#0D9488]",
  },
  {
    title: "Teeth Whitening",
    description:
      "Enamel-safe in-office brightening that lifts deep stains up to six shades in a single relaxing visit.",
    icon: Sparkles,
    iconBg: "bg-sky-50 text-sky-600",
  },
  {
    title: "Root Canal",
    description:
      "Microscope-guided endodontic therapy with gentle local numbing to relieve pain and save natural teeth.",
    icon: Microscope,
    iconBg: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Braces & Aligners",
    description:
      "Custom clear aligners and low-profile ceramic braces designed with 3D digital bite mapping.",
    icon: Smile,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Dental Implants",
    description:
      "Biocompatible titanium implants and natural porcelain crowns that restore full chewing confidence.",
    icon: ShieldCheck,
    iconBg: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Kids Dentistry",
    description:
      "Friendly, fear-free checkups, fluoride protection, and sealants tailored for growing smiles.",
    icon: Baby,
    iconBg: "bg-blue-50 text-blue-600",
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] font-bold tracking-tight text-[#0F172A]">
            Our Services
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Comprehensive, evidence-based dental treatments delivered with gentle
            precision for every age.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group bg-white border border-[#E2E8F0]/90 rounded-2xl p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-md hover:border-[#99F6E4] transition-all flex flex-row sm:flex-col items-start gap-4 sm:gap-0 min-w-0"
              >
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl shrink-0 ${service.iconBg}`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 sm:mt-5">
                  <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-sm text-[#64748B] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

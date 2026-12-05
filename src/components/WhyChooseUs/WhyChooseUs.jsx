import React from "react";
import { BadgeCheck, Clock, Leaf, ScanLine } from "lucide-react";

const benefits = [
  {
    title: "Modern Equipment",
    description:
      "3D digital scanners and low-dose imaging for faster, more accurate diagnostics.",
    icon: ScanLine,
  },
  {
    title: "Painless Treatment",
    description:
      "Gentle numbing, laser precision, and calming sedation options for anxious patients.",
    icon: Leaf,
  },
  {
    title: "Expert Doctors",
    description:
      "Board-certified specialists with over 15 years of clinical and cosmetic mastery.",
    icon: BadgeCheck,
  },
  {
    title: "Flexible Hours",
    description:
      "Early morning, evening, and Saturday appointments that fit your family schedule.",
    icon: Clock,
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="about"
      className="bg-[#F0FDFA]/80 border-y border-[#CCFBF1]/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] font-bold tracking-tight text-[#0F172A]">
            Why Choose SmileCare
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Clinical excellence paired with thoughtful hospitality at every step
            of your visit.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-white rounded-2xl border border-[#E2E8F0]/80 p-5 sm:p-6 shadow-2xs hover:shadow-md hover:border-[#99F6E4] transition-all flex flex-row sm:flex-col items-start sm:items-center text-left sm:text-center gap-4 min-w-0"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#CCFBF1]/70 text-[#0D9488] shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                    {item.description}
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

export default WhyChooseUs;

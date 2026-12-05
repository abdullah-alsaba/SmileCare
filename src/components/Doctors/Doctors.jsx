import React from "react";
import { UserRound } from "lucide-react";

const doctors = [
  {
    name: "Dr. Elena Vance",
    specialty: "Cosmetic & General Dentist",
    credentials: "DDS, UCSF School of Dentistry",
    experience: "15 Years Experience",
    initials: "EV",
  },
  {
    name: "Dr. Marcus Chen",
    specialty: "Specialist Orthodontist",
    credentials: "DMD, MS, Harvard Dental Medicine",
    experience: "12 Years Experience",
    initials: "MC",
  },
  {
    name: "Dr. Priya Nair",
    specialty: "Pediatric Dentist",
    credentials: "DDS, UCLA Pediatric Residency",
    experience: "10 Years Experience",
    initials: "PN",
  },
];

const Doctors = () => {
  return (
    <section id="doctors" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] font-bold tracking-tight text-[#0F172A]">
            Meet Our Expert Dentists
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Dedicated specialists committed to unhurried, transparent, and
            compassionate care.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {doctors.map((doctor) => (
            <article
              key={doctor.name}
              className="bg-white border border-[#E2E8F0]/90 rounded-2xl p-6 sm:p-8 text-center shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-md hover:border-[#99F6E4] transition-all flex flex-col items-center min-w-0"
            >
              <div
                aria-hidden="true"
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#CCFBF1] bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/60 flex items-center justify-center shadow-2xs"
              >
                <UserRound className="w-10 h-10 sm:w-11 sm:h-11 text-[#0D9488]/60" />
                <span className="absolute -bottom-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#CCFBF1] text-[11px] font-semibold text-[#0F766E] shadow-2xs">
                  {doctor.initials}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                {doctor.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0D9488]">
                {doctor.specialty}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {doctor.credentials}
                <span className="hidden sm:inline"> • {doctor.experience}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;

import React from "react";
import Image from "next/image";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  Phone,
  ShieldCheck,
  Smile,
  Star,
} from "lucide-react";
import Button from "../Button/Button";

const heroStats = [
  {
    value: "4.9",
    label: "Patient Rating",
    mobileLabel: "Rating",
    icon: Star,
    iconColor: "text-amber-500 fill-amber-500",
    iconBg: "bg-amber-50",
  },
  {
    value: "15+",
    label: "Years Experience",
    mobileLabel: "Years Exp.",
    icon: Award,
    iconColor: "text-[#0D9488]",
    iconBg: "bg-[#CCFBF1]/60",
  },
  {
    value: "5,000+",
    label: "Happy Patients",
    mobileLabel: "Patients",
    icon: Smile,
    iconColor: "text-[#0D9488]",
    iconBg: "bg-[#CCFBF1]/60",
  },
];

const Hero = () => {
  return (
    <section
      className="relative overflow-x-clip py-10 sm:py-14 lg:py-20"
      style={{
        background:
          "radial-gradient(ellipse 68% 85% at 84% 18%, rgba(204, 251, 241, 0.72) 0%, rgba(240, 253, 250, 0.5) 45%, #ffffff 80%)",
      }}
    >
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#CCFBF1] px-3.5 py-1.5 shadow-2xs">
              <BadgeCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#0F766E]">
                Trusted Family &amp; Cosmetic Dentistry
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(2.25rem,1.4rem+3.2vw,3.75rem)] font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              Healthy Smiles{" "}
              <span className="block sm:inline lg:block">Start Here</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              Experience gentle, painless modern dental care tailored to your
              comfort. From routine checkups to cosmetic transformations, our
              specialists keep your smile bright and healthy.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button
                href="#book"
                size="lg"
                className="w-full sm:w-auto min-h-12"
              >
                <CalendarDays className="w-4 h-4 shrink-0" />
                <span>Book Appointment</span>
              </Button>

              <Button
                href="tel:+14155550194"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-12 border-[#0D9488]/60 text-[#0F766E]"
              >
                <Phone className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span>Call Now</span>
              </Button>
            </div>

            {/* Trust Stats */}
            <div className="mt-8 pt-6 border-t border-[#E2E8F0]/90 grid grid-cols-3 gap-3 sm:gap-6">
              {heroStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 min-w-0"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${stat.iconBg}`}
                    >
                      <Icon className={`w-4 h-4 ${stat.iconColor}`} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-lg sm:text-xl font-bold text-[#0F172A] leading-tight">
                        {stat.value}
                      </p>
                      <p className="text-xs text-[#64748B] sm:hidden">
                        {stat.mobileLabel}
                      </p>
                      <p className="hidden sm:block text-xs sm:text-sm text-[#64748B]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image Showcase */}
          <div className="lg:col-span-6 min-w-0">
            <div className="relative mx-auto max-w-lg lg:max-w-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-[#99F6E4]/25 blur-2xl"
              />
              <div
                className="relative aspect-[1.18/1] w-full overflow-hidden border-[8px] border-white/95 ring-1 ring-[#CCFBF1]/80 bg-[#E6F7F5] shadow-[0_20px_50px_rgba(13,148,136,0.12)]"
                style={{ borderRadius: "56% 44% 52% 48% / 54% 46% 54% 46%" }}
              >
                <Image
                  src="/doctor_patient.png"
                  alt="Smiling dentist consulting with a happy patient at SmileCare Dental"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Floating Info Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-3 sm:-left-4 lg:-left-6 bg-white/95 backdrop-blur-sm border border-[#E2E8F0]/90 rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.08)] flex items-center gap-3 max-w-xs mx-auto sm:mx-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[#0D9488] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#0F172A] leading-snug">
                    Painless Laser &amp; Digital Care
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#64748B]">
                    Same-day emergency slots open
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
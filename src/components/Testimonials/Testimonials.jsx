"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Hannah Morales",
    treatment: "Teeth Whitening",
    initials: "HM",
    image: "/Hannah Morales.jpeg",
    quote:
      "I used to dread dental visits, but Dr. Vance made my whitening and checkup completely painless. The clinic feels calm and spotless.",
  },
  {
    name: "David Kim",
    treatment: "Clear Aligners",
    initials: "DK",
    image: "/David Kim.jpeg",
    quote:
      "Dr. Chen walked me through my clear aligner plan with 3D scans. Six months in, my bite feels great and the team is always on time.",
  },
  {
    name: "Patricia Gomez",
    treatment: "Dental Implants",
    initials: "PG",
    image: "/Patricia.jpeg",
    quote:
      "My dental implant looks and feels completely natural. Every price and step was explained clearly upfront with zero surprises.",
  },
  {
    name: "Jameson Reed",
    treatment: "Family Checkup",
    initials: "JR",
    image: null,
    quote:
      "Our whole family comes here every six months. Appointments start right on schedule and the kids actually look forward to visiting.",
  },
];

const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const visibleTestimonials = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIndex + offset) % testimonials.length;
    return testimonials[idx];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#F8FAFC] border-t border-[#E2E8F0]/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.75rem,1.25rem+1.8vw,2.5rem)] font-bold tracking-tight text-[#0F172A]">
              What Our Patients Say
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Verified stories from families who trust SmileCare with their
              smiles.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] hover:border-[#0D9488] text-[#475569] hover:text-[#0D9488] inline-flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] hover:border-[#0D9488] text-[#475569] hover:text-[#0D9488] inline-flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleTestimonials.map((item) => (
            <article
              key={item.name}
              className="bg-white border border-[#E2E8F0]/90 rounded-2xl p-6 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <Quote
                    className="w-5 h-5 text-[#CBD5E1] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center gap-3">
                {item.image ? (
                  <div className="relative w-10 h-10 rounded-full border border-[#CCFBF1] overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[#0F766E] font-semibold text-xs flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#64748B] truncate">
                    {item.treatment}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

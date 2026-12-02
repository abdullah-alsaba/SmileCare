"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Doctors", href: "/doctors" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white w-full sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-360 mx-auto px-6 lg:px-8 flex justify-between items-center h-20">
        <div className="shrink-0">
          <Link href="/">
            <Image
              src="/smilecare_dental_logo.svg"
              alt="SmileCare Brand Logo"
              width={180}
              height={50}
              className="w-40 md:w-45 h-auto"
              priority
            />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <ul className="flex gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-[15px] transition-colors ${
                      active
                        ? "text-[#0D9488] font-semibold"
                        : "text-[#4B5563] font-medium hover:text-[#0D9488]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/book"
            className="bg-[#0D9488] hover:bg-[#0F766E] text-white px-6 py-2.5 rounded-full text-[15px] font-medium transition-colors"
          >
            Book Appointment
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/book"
            className="bg-[#0D9488] text-white px-4 py-2 rounded-full text-xs font-semibold"
          >
            Book Appointment
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-[#0D9488] focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <ul className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                      active
                        ? "bg-teal-50 text-[#0D9488]"
                        : "text-gray-700 hover:bg-gray-50 hover:text-[#0D9488]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

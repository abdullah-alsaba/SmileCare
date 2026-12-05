import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/#top" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Doctors", href: "/#doctors" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Contact", href: "/#contact" },
];

const serviceLinks = [
  "General Checkup",
  "Teeth Whitening",
  "Root Canal",
  "Braces & Aligners",
  "Dental Implants",
  "Kids Dentistry",
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 min-w-0">
            <Link href="/#top" className="inline-flex items-center gap-2.5">
              <Image
                src="/smilecare_dental_favicon.svg"
                alt="SmileCare Dental"
                width={32}
                height={32}
                className="w-8 h-8 rounded-lg"
              />
              <span className="text-lg font-bold tracking-tight text-white">
                SmileCare Dental
              </span>
            </Link>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              450 Medical Plaza, Suite 210,
              <br />
              San Francisco, CA 94107
            </p>
            <p className="mt-2.5 text-sm">
              <a
                href="tel:+14155550194"
                className="text-slate-300 hover:text-[#2DD4BF] transition-colors"
              >
                (415) 555-0194
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2 min-w-0">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-[#2DD4BF] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-3 min-w-0">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/#services"
                    className="text-sm text-slate-400 hover:text-[#2DD4BF] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Connect */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 min-w-0">
            <h3 className="text-sm font-semibold text-white">
              Hours &amp; Connect
            </h3>
            <div className="mt-4 space-y-1.5 text-sm text-slate-400">
              <p>Mon–Fri: 8:00 AM – 6:00 PM</p>
              <p>Sat: 9:00 AM – 4:00 PM</p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-slate-800/90 border border-slate-700 hover:border-[#2DD4BF] text-slate-300 hover:text-[#2DD4BF] inline-flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; 2026 SmileCare Dental. All rights reserved.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#2DD4BF] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

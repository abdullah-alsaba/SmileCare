"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Button from "../Button/Button";

const serviceOptions = [
  "General Checkup",
  "Teeth Whitening",
  "Root Canal",
  "Braces & Aligners",
  "Dental Implants",
  "Kids Dentistry",
];

const initialValues = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  preferredDate: "",
  message: "",
};

const validateField = (name, value) => {
  const trimmed = value.trim();

  switch (name) {
    case "fullName":
      return trimmed.length >= 2 ? "" : "Please enter your full name.";
    case "phone": {
      const digits = trimmed.replace(/\D/g, "");
      return digits.length >= 7
        ? ""
        : "Please enter a valid phone number (at least 7 digits).";
    }
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? ""
        : "Enter an email address in the format you@example.com.";
    case "service":
      return trimmed ? "" : "Please select a dental service.";
    case "preferredDate":
      return trimmed ? "" : "Please choose your preferred appointment date.";
    default:
      return "";
  }
};

const requiredFields = [
  "fullName",
  "phone",
  "email",
  "service",
  "preferredDate",
];

const BookingSection = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (submittedInfo) {
      setSubmittedInfo(null);
    }

    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!requiredFields.includes(name)) return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};
    const nextTouched = {};

    for (const field of requiredFields) {
      nextTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    const firstInvalidField = requiredFields.find((field) => nextErrors[field]);
    if (firstInvalidField && formRef.current) {
      const targetEl = formRef.current.elements.namedItem(firstInvalidField);
      if (targetEl && typeof targetEl.focus === "function") {
        targetEl.focus();
      }
      return;
    }

    setSubmittedInfo({
      name: values.fullName.trim(),
      service: values.service,
      date: values.preferredDate,
    });
    setValues(initialValues);
    setTouched({});
    setErrors({});
  };

  const getInputClassName = (hasError) =>
    `w-full min-h-12 rounded-xl border bg-white px-4 py-2.5 text-base sm:text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 ${
      hasError
        ? "border-red-500 bg-red-50/40 focus-visible:outline-red-500"
        : "border-[#CBD5E1] hover:border-[#94A3B8] focus-visible:border-[#0D9488] focus-visible:outline-[#0D9488]"
    }`;

  return (
    <section id="book" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-360 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Card: Booking Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] sm:bg-white border border-[#E2E8F0] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(15,23,42,0.04)] min-w-0">
            <h2
              id="booking-heading"
              className="text-[clamp(1.625rem,1.25rem+1.5vw,2.25rem)] font-bold tracking-tight text-[#0F172A]"
            >
              Book Your Visit
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Select your preferred service and date—our care coordinator will
              confirm within 2 hours.
            </p>

            {submittedInfo && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4 flex items-start gap-3 text-sm text-[#0F766E]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    Appointment request received for {submittedInfo.name}!
                  </p>
                  <p className="mt-0.5 text-[#334155]">
                    We will confirm your{" "}
                    <span className="font-medium">{submittedInfo.service}</span>{" "}
                    visit on{" "}
                    <span className="font-medium">{submittedInfo.date}</span>{" "}
                    shortly.
                  </p>
                </div>
              </div>
            )}

            <form
              ref={formRef}
              aria-labelledby="booking-heading"
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 sm:mt-7 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-full-name"
                    className="text-sm font-medium text-[#1E293B]"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Jordan Taylor"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "booking-full-name-error" : undefined
                    }
                    className={getInputClassName(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p
                      id="booking-full-name-error"
                      className="flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-phone"
                    className="text-sm font-medium text-[#1E293B]"
                  >
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    enterKeyHint="next"
                    placeholder="(415) 555-0142"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "booking-phone-error" : undefined
                    }
                    className={getInputClassName(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p
                      id="booking-phone-error"
                      className="flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-email"
                    className="text-sm font-medium text-[#1E293B]"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="jordan@email.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "booking-email-error" : undefined
                      }
                      className={`${getInputClassName(Boolean(errors.email))} pl-10`}
                    />
                  </div>
                  {errors.email && (
                    <p
                      id="booking-email-error"
                      className="flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-service"
                    className="text-sm font-medium text-[#1E293B]"
                  >
                    Service <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="booking-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? "booking-service-error" : undefined
                      }
                      className={`${getInputClassName(Boolean(errors.service))} appearance-none pr-10`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.service && (
                    <p
                      id="booking-service-error"
                      className="flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-date"
                  className="text-sm font-medium text-[#1E293B]"
                >
                  Preferred Date <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  required
                  value={values.preferredDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={
                    errors.preferredDate ? "booking-date-error" : undefined
                  }
                  className={getInputClassName(Boolean(errors.preferredDate))}
                />
                {errors.preferredDate && (
                  <p
                    id="booking-date-error"
                    className="flex items-center gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.preferredDate}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-message"
                  className="text-sm font-medium text-[#1E293B]"
                >
                  Message
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={3}
                  enterKeyHint="done"
                  placeholder="Share any questions, comfort preferences, or insurance details..."
                  value={values.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#CBD5E1] hover:border-[#94A3B8] bg-white px-4 py-3 text-base sm:text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus-visible:border-[#0D9488] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D9488] resize-y"
                />
              </div>

              <div className="pt-1">
                <Button
                  href={null}
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto min-h-12 px-8"
                >
                  Book Now
                </Button>
              </div>
            </form>
          </div>

          {/* Right Card: Clinic Information */}
          <aside
            id="contact"
            className="lg:col-span-5 bg-[#F0FDFA] border border-[#CCFBF1] rounded-3xl p-5 sm:p-8 shadow-[0_4px_20px_rgba(13,148,136,0.06)] min-w-0"
          >
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
              Clinic Information
            </h3>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Conveniently located with validated parking and ground-floor
              access.
            </p>

            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#CCFBF1] text-[#0D9488] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">Address</p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    450 Medical Plaza, Suite 210, San Francisco, CA 94107
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#CCFBF1] text-[#0D9488] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">Phone</p>
                  <a
                    href="tel:+14155550194"
                    className="text-sm text-[#475569] hover:text-[#0D9488] transition-colors"
                  >
                    (415) 555-0194
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#CCFBF1] text-[#0D9488] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">Email</p>
                  <a
                    href="mailto:care@smilecaredental.com"
                    className="text-sm text-[#475569] hover:text-[#0D9488] transition-colors break-all"
                  >
                    care@smilecaredental.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#CCFBF1] text-[#0D9488] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Opening Hours
                  </p>
                  <p className="text-sm text-[#475569]">
                    Mon–Fri: 8:00 AM – 6:00 PM
                  </p>
                  <p className="text-sm text-[#475569]">
                    Saturday: 9:00 AM – 4:00 PM
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-7 bg-white border border-[#CCFBF1] rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F0FDFA] text-[#0D9488] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] truncate">
                    Mission Bay District
                  </p>
                  <p className="text-xs text-[#64748B] truncate">
                    2 min from Muni
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=450+Medical+Plaza+San+Francisco+CA+94107"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-3.5 py-2 rounded-full border border-[#CCFBF1] bg-[#F0FDFA] hover:bg-[#CCFBF1]/60 text-xs font-semibold text-[#0F766E] transition-colors"
              >
                View Map
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;

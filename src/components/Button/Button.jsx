import Link from "next/link";
import React from "react";

const variantClasses = {
  primary:
    "bg-[#0D9488] hover:bg-[#0F766E] text-white border border-transparent shadow-sm",
  outline:
    "bg-white hover:bg-[#F0FDFA] text-[#0F172A] border border-[#CBD5E1] hover:border-[#0D9488]",
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs font-semibold",
  md: "px-6 py-2.5 text-[15px] font-medium",
  lg: "px-6 py-3 text-sm sm:text-[15px] font-semibold",
  responsive:
    "px-4 py-2 text-xs font-semibold md:px-6 md:py-2.5 md:text-[15px] md:font-medium",
};

const Button = ({
  children = "Book Appointment",
  href = "/#book",
  variant = "primary",
  size = "responsive",
  className = "",
  type = "button",
  onClick,
  ...props
}) => {
  const baseClasses =
    `inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer ${
      variantClasses[variant] || variantClasses.primary
    } ${sizeClasses[size] || sizeClasses.responsive} ${className}`.trim();

  if (href) {
    const isExternalProtocol =
      href.startsWith("tel:") || href.startsWith("mailto:");

    if (isExternalProtocol) {
      return (
        <a href={href} className={baseClasses} {...props}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
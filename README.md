# SmileCare Dental

A modern, responsive dental clinic landing page built with **Next.js (App Router)**, **React**, and **Tailwind CSS**. Designed to deliver a calm, trustworthy patient experience across mobile, tablet, and desktop viewports.

**Live Demo:** [https://smilecare-eta-one.vercel.app/](https://smilecare-eta-one.vercel.app/)

---

## Key Features

- **Responsive Sticky Navbar** — Desktop navigation bar paired with a mobile drawer menu, accessible toggle states, and smooth anchor navigation across page sections.
- **Reusable Button Component** — Configurable `primary` and `outline` variants, responsive sizing (`sm`, `md`, `lg`, `responsive`), and automatic handling of internal links, `tel:`/`mailto:` links, and `<button>` actions.
- **Hero Section** — Fluid `clamp()` typography, soft radial mint backdrop, CTA buttons (`Book Appointment` & `Call Now`), patient trust metrics (`4.9` rating, `15+` years experience, `5,000+` happy patients), and an organic framed consultation photo.
- **Services & Clinic Highlights** — 6-card **Our Services** grid (`General Checkup`, `Teeth Whitening`, `Root Canal`, `Braces & Aligners`, `Dental Implants`, `Kids Dentistry`) and 4-card **Why Choose SmileCare** section adapting between horizontal mobile cards and multi-column desktop grids.
- **Expert Dentists & Patient Testimonials** — Specialist profiles (`Dr. Elena Vance`, `Dr. Marcus Chen`, `Dr. Priya Nair`) with portraits, plus an interactive **What Our Patients Say** testimonial carousel with previous/next controls.
- **Accessible Appointment Booking & Clinic Info** — Client-validated **Book Your Visit** form (on-blur and on-submit validation, focus routing to the first invalid field, `autocomplete`/`inputMode` attributes, and status confirmation) paired with clinic hours, contact links, and map preview.
- **SEO & Metadata** — Configured Open Graph, Twitter cards, favicon/app icons, and viewport metadata in `src/app/layout.js`.

---

## Tech Stack

| Technology | Version / Package |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (`16.4.6`) |
| UI Library | [React](https://react.dev/) (`19.3.0`) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (`4.3.3` via `@tailwindcss/turbopack`) |
| Icons | [Lucide React](https://lucide.dev/) (`^1.86.0`) |
| Fonts | `Geist` & `Geist Mono` (`next/font/google`) |
| Linting | ESLint (`9`, `eslint-config-next` `16.4.6`) |

---

## Project Structure

```text
smilecare/
├── public/
│   ├── doctor_patient.png
│   ├── dr elena.jpeg
│   ├── dr marcus.jpeg
│   ├── dr priya.jpeg
│   ├── Hannah Morales.jpeg
│   ├── David Kim.jpeg
│   ├── Patricia.jpeg
│   ├── og-image.png
│   ├── smilecare_dental_favicon.svg
│   └── smilecare_dental_logo.svg
├── src/
│   ├── app/
│   │   ├── apple-icon.png
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── BookingSection/
│       │   └── BookingSection.jsx
│       ├── Button/
│       │   └── Button.jsx
│       ├── Doctors/
│       │   └── Doctors.jsx
│       ├── Footer/
│       │   └── Footer.jsx
│       ├── Hero/
│       │   └── Hero.jsx
│       ├── Navbar/
│       │   └── Navbar.jsx
│       ├── Services/
│       │   └── Services.jsx
│       ├── Testimonials/
│       │   └── Testimonials.jsx
│       └── WhyChooseUs/
│           └── WhyChooseUs.jsx
├── next.config.mjs
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `18.18+` (or `20+` LTS recommended)
- **npm** (included with Node.js)

### Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/abdullah-alsaba/SmileCare.git
   cd SmileCare
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across the project |

---

## Deployment

Deployed on **Vercel**: [https://smilecare-eta-one.vercel.app/](https://smilecare-eta-one.vercel.app/)

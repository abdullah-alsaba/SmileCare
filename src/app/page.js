import BookingSection from "@/components/BookingSection/BookingSection";
import Doctors from "@/components/Doctors/Doctors";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Services from "@/components/Services/Services";
import Testimonials from "@/components/Testimonials/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Doctors />
        <Testimonials />
        <BookingSection />
      </main>
    </div>
  );
}

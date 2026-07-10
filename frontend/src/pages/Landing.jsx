import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
// import Services from "@/components/sections/Services";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Testimonials from "@/components/sections/Testimonials";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export default function Landing() {
  return (
    <div data-testid="landing-root" className="min-h-screen bg-[#0A0A0A] text-white font-body overflow-x-clip">
      <Navbar />
      <Hero />
      {/* <Services /> */}
      <ServicesGrid />
      <WhyChooseUs />
      <BeforeAfter />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}

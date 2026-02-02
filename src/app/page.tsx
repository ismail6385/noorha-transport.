import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BookingSteps from "@/components/BookingSteps";
import TopRoutes from "@/components/TopRoutes";
import Stats from "@/components/Stats";
import Drivers from "@/components/Drivers";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import TransportCompany from "@/components/TransportCompany";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BookingSteps />
      <TopRoutes />
      <Stats />
      <TransportCompany />
      <Drivers />
      <Testimonials />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </main>
  );
}

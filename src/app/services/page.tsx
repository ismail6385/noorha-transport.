import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesComponent from "@/components/Services";
import ServiceHero from "@/components/ServiceHero";
import FAQ from "@/components/FAQ";

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <ServiceHero />

            {/* Main Services List */}
            <ServicesComponent />

            {/* FAQ Section */}
            <FAQ />

            <Footer />
        </main>
    );
}

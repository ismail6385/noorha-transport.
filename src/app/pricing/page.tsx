import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingTable from "@/components/PricingTable";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
    title: "Taxi Prices & Fares | Dammam, Khobar, Bahrain Rates | Noorha Transport",
    description: "Check our taxi prices and fares. Fixed rates for Dammam to Bahrain, Khobar to Bahrain, airport transfers. No hidden costs, cheap taxi service with transparent pricing.",
    keywords: "taxi prices, taxi fare, taxi cost, cheap taxi, dammam bahrain taxi price, khobar bahrain fare, taxi rates saudi arabia, affordable taxi",
};

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 bg-zinc-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    {/* Abstract background pattern or gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-black" />
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-vermilion/20 rounded-full blur-3xl opacity-50" />
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-vermilion/10 rounded-full blur-3xl opacity-50" />
                </div>
                <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                        Our Rates
                    </h1>
                    <p className="text-lg leading-8 text-zinc-300 max-w-2xl mx-auto">
                        Clear, competitive, and fixed pricing for all your travel needs across the Eastern Province and beyond.
                    </p>
                </div>
            </div>

            <PricingTable />

            <div className="bg-zinc-50">
                <FAQ />
            </div>

            <Footer />
        </main>
    );
}

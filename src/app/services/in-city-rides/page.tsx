import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { MapPin, Clock, Car, Phone, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "In-City Rides | Local Taxi Service | Noorha Transport",
    description: "Book comfortable in-city taxi rides across Dammam, Khobar, and Jubail. Professional drivers, fixed prices, 24/7 service.",
    keywords: "in city taxi, local taxi dammam, taxi khobar, jubail taxi service",
};

export default function InCityRidesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] opacity-20 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <MapPin className="w-4 h-4" />
                            Local Transport
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            In-City Rides
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Comfortable and reliable taxi service within Dammam, Khobar, and Jubail. Available 24/7 for all your local transportation needs.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="https://wa.me/966562471583"
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our In-City Service?</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">24/7 Available</h3>
                            <p className="text-zinc-600 text-sm">Round-the-clock service for all your local transportation needs.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Car className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Clean Vehicles</h3>
                            <p className="text-zinc-600 text-sm">Well-maintained, air-conditioned cars for your comfort.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Fixed Prices</h3>
                            <p className="text-zinc-600 text-sm">No surge pricing. Know your fare before you ride.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Phone className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Easy Booking</h3>
                            <p className="text-zinc-600 text-sm">Book via WhatsApp, phone, or our online form.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-vermilion">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Need a Ride in the City?
                    </h2>
                    <p className="text-white/90 text-lg mb-8">
                        Book your in-city taxi now. Fast, reliable, affordable.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-2 bg-white text-vermilion px-8 py-4 rounded-xl font-semibold text-lg hover:bg-zinc-100 transition-all"
                        >
                            Book Online
                        </Link>
                        <a
                            href="tel:+966562471583"
                            className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
                        >
                            <Phone className="w-5 h-5" />
                            +966 56 247 1583
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

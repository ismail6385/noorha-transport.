import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { MapPin, Clock, Car, Phone, CheckCircle2, X, ArrowRight, Smartphone } from "lucide-react";

export const metadata: Metadata = {
    title: "Uber Alternative in Dammam & Khobar | Online Taxi Service | Noorha Transport",
    description: "Looking for Uber in Dammam? Try Noorha Transport - the best alternative for online taxi booking in Dammam, Khobar, Jubail. Fixed prices, professional drivers, 24/7 service.",
    keywords: "uber dammam, uber in dammam, uber khobar, online taxi dammam, careem dammam, taxi app dammam, dammam taxi booking, online taxi saudi arabia",
};

export default function UberAlternativePage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] opacity-20 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Smartphone className="w-4 h-4" />
                            Online Taxi Booking
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Best Uber Alternative in Dammam & Khobar
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Looking for Uber in Dammam? Noorha Transport offers the same convenience with better prices - especially for airport transfers and long-distance trips to Bahrain and Riyadh.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Online Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="https://wa.me/966562471583"
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                Book via WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Section */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Noorha Transport vs Uber/Careem</h2>
                    <p className="text-center text-zinc-600 mb-12 max-w-2xl mx-auto">
                        See why travelers in the Eastern Province choose us over ride-hailing apps
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-zinc-100">
                                    <th className="text-left p-4 font-bold">Feature</th>
                                    <th className="text-center p-4 font-bold text-vermilion">Noorha Transport</th>
                                    <th className="text-center p-4 font-bold text-zinc-500">Uber/Careem</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b">
                                    <td className="p-4">Dammam to Bahrain</td>
                                    <td className="p-4 text-center"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">SAR 250 Fixed</span></td>
                                    <td className="p-4 text-center"><span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">SAR 350-500+</span></td>
                                </tr>
                                <tr className="border-b bg-zinc-50">
                                    <td className="p-4">Dammam to Riyadh</td>
                                    <td className="p-4 text-center"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">SAR 600 Fixed</span></td>
                                    <td className="p-4 text-center"><span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">SAR 800-1200+</span></td>
                                </tr>
                                <tr className="border-b">
                                    <td className="p-4">Airport Pickup</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                </tr>
                                <tr className="border-b bg-zinc-50">
                                    <td className="p-4">Surge Pricing</td>
                                    <td className="p-4 text-center"><X className="w-5 h-5 text-green-500 mx-auto" /> No surge</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-red-500 mx-auto" /> Yes, 2-3x</td>
                                </tr>
                                <tr className="border-b">
                                    <td className="p-4">Advance Booking</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                    <td className="p-4 text-center"><span className="text-zinc-500">Limited</span></td>
                                </tr>
                                <tr className="border-b bg-zinc-50">
                                    <td className="p-4">Cross-Border (Bahrain)</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                    <td className="p-4 text-center"><X className="w-5 h-5 text-red-500 mx-auto" /> Not available</td>
                                </tr>
                                <tr className="border-b">
                                    <td className="p-4">WhatsApp Booking</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                    <td className="p-4 text-center"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                                </tr>
                                <tr className="bg-zinc-50">
                                    <td className="p-4">Same Driver Return Trip</td>
                                    <td className="p-4 text-center"><CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" /></td>
                                    <td className="p-4 text-center"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* When to Choose Us */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">When to Choose Noorha Over Uber?</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-sm">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <MapPin className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Going to Bahrain</h3>
                            <p className="text-zinc-600 mb-4">Uber and Careem don't cross the King Fahd Causeway. We specialize in Dammam/Khobar to Bahrain trips with all border documentation handled.</p>
                            <Link href="/services/dammam-to-bahrain-taxi" className="text-vermilion font-medium hover:underline">Learn more →</Link>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-sm">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <Car className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Long-Distance to Riyadh</h3>
                            <p className="text-zinc-600 mb-4">Our fixed SAR 600 rate beats Uber's surge pricing for Dammam to Riyadh. No surprises, no variable fares based on demand.</p>
                            <Link href="/services/dammam-to-riyadh-taxi" className="text-vermilion font-medium hover:underline">Learn more →</Link>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-sm">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <Clock className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Airport Transfers</h3>
                            <p className="text-zinc-600 mb-4">Book in advance for guaranteed pickup at Dammam Airport (DMM). No waiting, no searching for drivers. We track your flight.</p>
                            <Link href="/services/dammam-airport-taxi" className="text-vermilion font-medium hover:underline">Learn more →</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* How to Book */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">How to Book Online Taxi in Dammam</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                            <h3 className="font-bold mb-2">Choose Method</h3>
                            <p className="text-zinc-600 text-sm">WhatsApp, Phone call, or Online booking form</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                            <h3 className="font-bold mb-2">Share Details</h3>
                            <p className="text-zinc-600 text-sm">Pickup location, destination, date & time</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                            <h3 className="font-bold mb-2">Get Quote</h3>
                            <p className="text-zinc-600 text-sm">Instant fixed price - no surge, no hidden fees</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">4</div>
                            <h3 className="font-bold mb-2">Confirm & Ride</h3>
                            <p className="text-zinc-600 text-sm">Driver arrives on time, pay after trip</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

                    <div className="space-y-6">
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">Is Uber available in Dammam?</h3>
                            <p className="text-zinc-600">Yes, Uber operates in Dammam and Khobar for local trips. However, for long-distance trips (Bahrain, Riyadh) and airport transfers, Noorha Transport offers better fixed rates without surge pricing.</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">Can I book Uber from Dammam to Bahrain?</h3>
                            <p className="text-zinc-600">No, Uber and Careem cannot cross the Saudi-Bahrain border. For Dammam/Khobar to Bahrain trips, you need a dedicated taxi service like Noorha Transport that handles causeway crossings.</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">What taxi apps work in Dammam?</h3>
                            <p className="text-zinc-600">Popular taxi apps in Dammam include Uber, Careem, and local apps. For the best rates on airport transfers and intercity trips, book directly with Noorha Transport via WhatsApp for personalized service.</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">How do I book online taxi in Dammam?</h3>
                            <p className="text-zinc-600">The easiest way is WhatsApp: message +966 56 247 1583 with your pickup location, destination, and time. You'll get an instant quote and confirmation. No app download needed!</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-vermilion">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Book Your Ride?
                    </h2>
                    <p className="text-white/90 text-lg mb-8">
                        Skip the app downloads. Book instantly via WhatsApp or our online form.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center gap-2 bg-white text-vermilion px-8 py-4 rounded-xl font-semibold text-lg hover:bg-zinc-100 transition-all"
                        >
                            Book Online
                        </Link>
                        <a
                            href="https://wa.me/966562471583"
                            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all"
                        >
                            <Phone className="w-5 h-5" />
                            WhatsApp Now
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

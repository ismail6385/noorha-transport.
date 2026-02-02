import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Plane, Clock, Car, Phone, CheckCircle2, MapPin, ArrowRight, CreditCard } from "lucide-react";

export const metadata: Metadata = {
    title: "Bahrain Airport Taxi | BAH Airport Transfer to Dammam/Khobar | Noorha Transport",
    description: "Book taxi from Bahrain International Airport (BAH) to Dammam, Khobar, Jubail. Meet & greet service, flight tracking, fixed prices. Cross-border taxi from Bahrain to Saudi Arabia.",
    keywords: "bahrain airport taxi, bah airport transfer, bahrain to dammam taxi, bahrain to khobar taxi, bahrain airport to saudi, bahrain international airport taxi",
};

export default function BahrainAirportTaxiPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] opacity-20 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Plane className="w-4 h-4" />
                            Airport Transfer Service
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Bahrain Airport Taxi to Saudi Arabia
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Reliable taxi service from Bahrain International Airport (BAH) to Dammam, Khobar, and Jubail. Cross-border specialists with 24/7 flight tracking.
                        </p>

                        {/* Price Box */}
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <p className="text-zinc-400 text-sm">BAH → Khobar</p>
                                    <p className="text-3xl font-bold text-white">SAR 280</p>
                                </div>
                                <div>
                                    <p className="text-zinc-400 text-sm">BAH → Dammam</p>
                                    <p className="text-3xl font-bold text-white">SAR 300</p>
                                </div>
                                <div>
                                    <p className="text-zinc-400 text-sm">Duration</p>
                                    <p className="text-3xl font-bold text-white">1.5-2 hrs</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book?from=Bahrain Airport (BAH)"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Airport Pickup
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="https://wa.me/966562471583?text=I%20need%20pickup%20from%20Bahrain%20Airport"
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Table */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Bahrain Airport Taxi Fares</h2>
                    <p className="text-center text-zinc-600 mb-12">Fixed prices including causeway toll</p>

                    <div className="grid md:grid-cols-3 gap-6">
                        {/* To Khobar */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-vermilion relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-vermilion text-white px-4 py-1 rounded-full text-sm font-medium">
                                Most Popular
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                                <Plane className="w-5 h-5 text-vermilion" />
                                <span className="text-zinc-500">→</span>
                                <MapPin className="w-5 h-5 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Bahrain Airport → Khobar</h3>
                            <p className="text-zinc-500 mb-4">~55 km, 1.5 hours</p>
                            <p className="text-4xl font-bold text-vermilion mb-4">SAR 280</p>
                            <ul className="space-y-2 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Meet & Greet at arrivals
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Causeway toll included
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Flight tracking
                                </li>
                            </ul>
                            <Link href="/book?from=Bahrain Airport&to=Al Khobar" className="block text-center bg-vermilion text-white py-3 rounded-lg font-semibold hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>

                        {/* To Dammam */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <div className="flex items-center gap-2 mb-2">
                                <Plane className="w-5 h-5 text-vermilion" />
                                <span className="text-zinc-500">→</span>
                                <MapPin className="w-5 h-5 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Bahrain Airport → Dammam</h3>
                            <p className="text-zinc-500 mb-4">~70 km, 1.5-2 hours</p>
                            <p className="text-4xl font-bold text-vermilion mb-4">SAR 300</p>
                            <ul className="space-y-2 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Meet & Greet at arrivals
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Causeway toll included
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Drop anywhere in Dammam
                                </li>
                            </ul>
                            <Link href="/book?from=Bahrain Airport&to=Dammam" className="block text-center bg-vermilion text-white py-3 rounded-lg font-semibold hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>

                        {/* To Jubail */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <div className="flex items-center gap-2 mb-2">
                                <Plane className="w-5 h-5 text-vermilion" />
                                <span className="text-zinc-500">→</span>
                                <MapPin className="w-5 h-5 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Bahrain Airport → Jubail</h3>
                            <p className="text-zinc-500 mb-4">~150 km, 2.5 hours</p>
                            <p className="text-4xl font-bold text-vermilion mb-4">SAR 450</p>
                            <ul className="space-y-2 mb-6 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Meet & Greet at arrivals
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Causeway toll included
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Industrial/Residential areas
                                </li>
                            </ul>
                            <Link href="/book?from=Bahrain Airport&to=Jubail" className="block text-center bg-vermilion text-white py-3 rounded-lg font-semibold hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Service */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Bahrain Airport Service</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Plane className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Flight Tracking</h3>
                            <p className="text-zinc-600 text-sm">We monitor your flight. If delayed, your driver adjusts accordingly. No extra charge.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Meet & Greet</h3>
                            <p className="text-zinc-600 text-sm">Driver waits at arrivals with your name sign. Easy pickup even on your first visit.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <CreditCard className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">All-Inclusive Price</h3>
                            <p className="text-zinc-600 text-sm">Causeway toll, parking fees, waiting time - all included. No surprises.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Car className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Clean Vehicles</h3>
                            <p className="text-zinc-600 text-sm">Well-maintained sedans and SUVs. AC, bottled water, phone chargers.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Border Crossing Info */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">King Fahd Causeway Information</h2>

                    <div className="bg-white rounded-2xl p-8 shadow-sm">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-bold mb-4 text-lg">What You Need</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>Valid passport (6+ months validity)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>Saudi visa (if required for your nationality)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>Exit stamp from Bahrain immigration</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>COVID requirements (check current rules)</span>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold mb-4 text-lg">Crossing Time</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-vermilion mt-0.5" />
                                        <span><strong>Weekdays:</strong> 30-45 minutes</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-vermilion mt-0.5" />
                                        <span><strong>Thursdays:</strong> 1-2 hours (busy)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-vermilion mt-0.5" />
                                        <span><strong>Weekends/Holidays:</strong> 1-3 hours</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-vermilion mt-0.5" />
                                        <span><strong>Best time:</strong> Early morning or late night</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

                    <div className="space-y-6">
                        <div className="bg-zinc-50 rounded-xl p-6">
                            <h3 className="font-bold mb-2">How do I get from Bahrain Airport to Dammam?</h3>
                            <p className="text-zinc-600">The best way is to book a private taxi like Noorha Transport. We pick you up at BAH arrivals and drive you directly to Dammam via King Fahd Causeway. The journey takes about 1.5-2 hours depending on border traffic.</p>
                        </div>
                        <div className="bg-zinc-50 rounded-xl p-6">
                            <h3 className="font-bold mb-2">Is there Uber from Bahrain Airport to Saudi?</h3>
                            <p className="text-zinc-600">No, Uber and Careem cannot cross the Saudi-Bahrain border. You need a dedicated cross-border taxi service. We specialize in this route and handle all causeway logistics.</p>
                        </div>
                        <div className="bg-zinc-50 rounded-xl p-6">
                            <h3 className="font-bold mb-2">How much is taxi from Bahrain Airport to Khobar?</h3>
                            <p className="text-zinc-600">Our fixed rate is SAR 280 (approximately BHD 28) for Bahrain Airport to Al Khobar. This includes causeway toll, meet & greet service, and up to 30 minutes waiting time at the airport.</p>
                        </div>
                        <div className="bg-zinc-50 rounded-xl p-6">
                            <h3 className="font-bold mb-2">Do I need to book in advance?</h3>
                            <p className="text-zinc-600">Yes, we recommend booking at least 6-12 hours in advance for airport pickups. This ensures we have a driver ready and tracking your flight. For same-day bookings, contact us on WhatsApp.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-vermilion">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Landing at Bahrain Airport?
                    </h2>
                    <p className="text-white/90 text-lg mb-8">
                        Book your taxi to Saudi Arabia now. We'll be waiting at arrivals.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/book?from=Bahrain Airport (BAH)"
                            className="inline-flex items-center gap-2 bg-white text-vermilion px-8 py-4 rounded-xl font-semibold text-lg hover:bg-zinc-100 transition-all"
                        >
                            Book Airport Pickup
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

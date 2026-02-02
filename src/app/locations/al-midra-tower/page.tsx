import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { MapPin, Clock, Car, Phone, CheckCircle2, Building2, Navigation, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "Taxi to Al Midra Tower Dhahran | Aramco HQ Transport | Noorha Transport",
    description: "Book taxi to Al Midra Tower, Saudi Aramco headquarters in Dhahran. Airport transfers, hotel pickups, corporate transport. Professional drivers familiar with Aramco security protocols.",
    keywords: "al midra tower, midra tower aramco, aramco headquarters, saudi aramco dhahran, taxi to aramco, dhahran taxi, aramco tower taxi",
};

export default function AlMidraTowerPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] opacity-20 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Building2 className="w-4 h-4" />
                            Corporate Transport
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Taxi to Al Midra Tower & Saudi Aramco HQ
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Professional taxi service to Al Midra Tower in Dhahran - the iconic Saudi Aramco headquarters. Airport transfers, hotel pickups, and corporate transportation.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book?to=Al Midra Tower, Dhahran"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <a
                                href="https://wa.me/966562471583?text=I%20need%20a%20taxi%20to%20Al%20Midra%20Tower%20Dhahran"
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Al Midra */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">What is Al Midra Tower?</h2>
                            <p className="text-zinc-600 mb-4">
                                <strong>Al Midra Tower</strong> (المدرا) is the iconic headquarters building of Saudi Aramco, located in Dhahran, Eastern Province. This modern architectural landmark serves as the administrative center for the world's largest oil company.
                            </p>
                            <p className="text-zinc-600 mb-4">
                                The tower is part of the larger Aramco compound and is a popular destination for:
                            </p>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-vermilion mt-0.5" />
                                    <span>Aramco employees and contractors</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-vermilion mt-0.5" />
                                    <span>Business visitors and corporate guests</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-vermilion mt-0.5" />
                                    <span>Job interview candidates</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-vermilion mt-0.5" />
                                    <span>Visitors to Aramco Visitors Center</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-zinc-100 rounded-2xl p-8">
                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-vermilion" />
                                Location Details
                            </h3>
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between border-b border-zinc-200 pb-2">
                                    <span className="text-zinc-500">Address</span>
                                    <span className="font-medium">Al Midra, Dhahran 34461</span>
                                </div>
                                <div className="flex justify-between border-b border-zinc-200 pb-2">
                                    <span className="text-zinc-500">From Dammam Airport</span>
                                    <span className="font-medium">25 km (~25 min)</span>
                                </div>
                                <div className="flex justify-between border-b border-zinc-200 pb-2">
                                    <span className="text-zinc-500">From Al Khobar</span>
                                    <span className="font-medium">15 km (~20 min)</span>
                                </div>
                                <div className="flex justify-between border-b border-zinc-200 pb-2">
                                    <span className="text-zinc-500">From Dammam City</span>
                                    <span className="font-medium">20 km (~25 min)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Nearby Gates</span>
                                    <span className="font-medium">Dhahran Gate, Khobar Gate</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Routes to Al Midra */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Popular Routes to Al Midra Tower</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-vermilion/10 rounded-lg flex items-center justify-center">
                                    <Navigation className="w-5 h-5 text-vermilion" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Dammam Airport → Al Midra</h3>
                                    <p className="text-sm text-zinc-500">25 min</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-vermilion mb-4">From SAR 80</p>
                            <Link href="/book?from=Dammam Airport&to=Al Midra Tower" className="block text-center bg-vermilion text-white py-2 rounded-lg font-medium hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-vermilion/10 rounded-lg flex items-center justify-center">
                                    <Navigation className="w-5 h-5 text-vermilion" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Al Khobar → Al Midra</h3>
                                    <p className="text-sm text-zinc-500">20 min</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-vermilion mb-4">From SAR 50</p>
                            <Link href="/book?from=Al Khobar&to=Al Midra Tower" className="block text-center bg-vermilion text-white py-2 rounded-lg font-medium hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-vermilion/10 rounded-lg flex items-center justify-center">
                                    <Navigation className="w-5 h-5 text-vermilion" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Bahrain → Al Midra</h3>
                                    <p className="text-sm text-zinc-500">1.5 hours</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-vermilion mb-4">From SAR 350</p>
                            <Link href="/book?from=Bahrain&to=Al Midra Tower" className="block text-center bg-vermilion text-white py-2 rounded-lg font-medium hover:bg-vermilion/90 transition-colors">
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Why Book With Noorha Transport?</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Aramco Familiar</h3>
                            <p className="text-zinc-600 text-sm">Our drivers know all Aramco gates, security procedures, and parking areas.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">On-Time Guarantee</h3>
                            <p className="text-zinc-600 text-sm">We understand the importance of punctuality for business meetings.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Car className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Premium Vehicles</h3>
                            <p className="text-zinc-600 text-sm">Clean, well-maintained sedans and SUVs suitable for corporate travel.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-vermilion/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Phone className="w-8 h-8 text-vermilion" />
                            </div>
                            <h3 className="font-bold mb-2">Easy Booking</h3>
                            <p className="text-zinc-600 text-sm">Book via WhatsApp, phone, or our online form. Corporate accounts available.</p>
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
                            <h3 className="font-bold mb-2">Where is Al Midra Tower located?</h3>
                            <p className="text-zinc-600">Al Midra Tower is located in Dhahran, Eastern Province, Saudi Arabia. It's part of the Saudi Aramco headquarters compound. The exact address is Al Midra, Dhahran 34461.</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">How do I get to Aramco headquarters from Dammam Airport?</h3>
                            <p className="text-zinc-600">The easiest way is to book a private taxi. We offer airport pickup service - our driver will meet you at arrivals and take you directly to Al Midra Tower or any Aramco gate (Dhahran Gate, Khobar Gate, Dammam Gate).</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">Can visitors enter Al Midra Tower?</h3>
                            <p className="text-zinc-600">Access to Al Midra Tower requires authorization from Saudi Aramco. Visitors typically need a sponsor inside Aramco. However, the Aramco Visitors Center at Dammam Gate is open to the public.</p>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold mb-2">What are the working hours for Aramco Dhahran?</h3>
                            <p className="text-zinc-600">Saudi Aramco office hours are typically Sunday to Thursday, 7:00 AM to 4:00 PM. We can arrange pickups and drop-offs to match your schedule.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-vermilion">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Need a Ride to Al Midra Tower?
                    </h2>
                    <p className="text-white/90 text-lg mb-8">
                        Book your corporate transport now. Professional drivers, on-time service.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/book?to=Al Midra Tower, Dhahran"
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

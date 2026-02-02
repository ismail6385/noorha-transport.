import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import { Plane, Clock, Shield, MapPin } from "lucide-react";

export default function AirportTransfersPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero-bg.png"
                        alt="Airport Transfer Service"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>
                <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                            Airport & Port Transfers
                        </h1>
                        <p className="text-lg leading-8 text-white/90">
                            Reliable, punctual, and comfortable transfers to and from King Fahd International Airport and major ports in the Eastern Province.
                        </p>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            Why Choose Our Airport Service?
                        </h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            We take the stress out of your travel start and end.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
                            <Clock className="h-10 w-10 text-vermilion mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Flight Tracking</h3>
                            <p className="text-zinc-600">We monitor your flight schedule to ensure we are there when you land, even if you're delayed.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
                            <Shield className="h-10 w-10 text-vermilion mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Fixed Prices</h3>
                            <p className="text-zinc-600">Transparent flat rates. No hidden fees or surge pricing when you land.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
                            <Plane className="h-10 w-10 text-vermilion mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Meet & Greet</h3>
                            <p className="text-zinc-600">Our professional driver will meet you at the arrivals hall with a name sign.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
                            <MapPin className="h-10 w-10 text-vermilion mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Door-to-Door</h3>
                            <p className="text-zinc-600">Direct service from the terminal to your hotel or residence doorstep.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="bg-zinc-50 py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <img
                                src="/images/benefit-relaxed.png"
                                alt="Relaxed airport transfer"
                                className="rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-black mb-6">
                                Start Your Journey in Comfort
                            </h2>
                            <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                                Avoid the long taxi queues and unpredictable app-hail waits. Pre-book your Noorha Transport transfer and step straight into a premium air-conditioned vehicle.
                            </p>
                            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
                                We serve Dammam (DMM), Riyadh (RUH), and Bahrain (BAH) airports, as well as major seaports in the region like Dammam Port.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-vermilion" />
                                    <span>60 minutes free waiting time</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-vermilion" />
                                    <span>Help with luggage</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-vermilion" />
                                    <span>24/7 Customer Support</span>
                                </li>
                            </ul>
                            <a
                                href="/book"
                                className="inline-block bg-vermilion text-white font-bold py-4 px-8 rounded-lg hover:bg-[#e64500] transition-colors"
                            >
                                Book Your Transfer
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <FAQ />
            <Contact />
            <Footer />
        </main>
    );
}

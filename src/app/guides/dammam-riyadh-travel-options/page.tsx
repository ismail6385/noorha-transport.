import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Car, Train, Bus } from "lucide-react";

export const metadata = {
    title: "Dammam to Riyadh: Road Trip vs SAPTCO vs Train | Noorha Transport",
    description: "Compare the best ways to travel from Dammam to Riyadh. Train schedules, SAPTCO bus prices, driving yourself, or booking a private taxi.",
};

export default function DammamRiyadhGuide() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Article Header */}
            <div className="pt-32 pb-12 bg-zinc-50 border-b border-zinc-200">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">
                    <Link href="/guides" className="inline-flex items-center text-sm text-zinc-500 hover:text-vermilion mb-8 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Back to Guides
                    </Link>
                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-vermilion mb-4">
                        <span className="bg-red-50 px-3 py-1 rounded-full">Intercity Travel</span>
                        <span className="text-zinc-400 flex items-center gap-1"><Clock className="h-3 w-3" /> 6 min read</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                        Dammam to Riyadh: Road Trip vs. Taxi vs. Train
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-zinc-500 pb-4">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Noorha Team</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Jan 08, 2026</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <article className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
                <div className="prose prose-lg prose-red max-w-none text-zinc-600">
                    <p className="lead text-xl text-zinc-900 font-medium mb-8">
                        The journey from the Eastern Province (Dammam/Khobar) to the capital, Riyadh, is one of the busiest routes in the Kingdom. Spanning approximately 400km (250 miles), travelers have several options. We compare them all to help you decide.
                    </p>

                    <div className="my-10 rounded-2xl overflow-hidden aspect-video relative">
                        <img
                            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2666&auto=format&fit=crop"
                            alt="Saudi Desert Highway"
                            className="object-cover w-full h-full"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Train className="h-6 w-6 text-vermilion" />
                        1. SRO Train (Saudi Railways)
                    </h2>
                    <p>
                        The train is a popular choice for solo travelers. It runs from Dammam Railway Station to Riyadh Railway Station.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Pros:</strong> Comfortable, safe, has a cafeteria.</li>
                        <li><strong>Cons:</strong> Fixed schedule (tickets sell out fast), stations are far from city centers (require taxi at both ends), limited luggage allowance.</li>
                        <li><strong>Cost:</strong> Approx 80-160 SAR per person depending on class.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Bus className="h-6 w-6 text-vermilion" />
                        2. SAPTCO Bus
                    </h2>
                    <p>
                        The bus is the most budget-friendly option but also the slowest.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Pros:</strong> Cheapest option.</li>
                        <li><strong>Cons:</strong> Takes 5-6 hours due to stops, less legroom, station-to-station only.</li>
                        <li><strong>Cost:</strong> Approx 60-80 SAR per person.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Car className="h-6 w-6 text-vermilion" />
                        3. Private Taxi / Chauffeur (Noorha Transport)
                    </h2>
                    <p>
                        Booking a private car is the superior choice for families, business groups, or anyone valuing privacy and speed.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Pros:</strong> Door-to-door (we pick you up from your home and drop you at your Riyadh hotel), leave whenever you want, unlimited luggage space (SUVs available), privacy for families.</li>
                        <li><strong>Cons:</strong> More expensive than a single bus ticket (but comparable for groups of 3-4).</li>
                        <li><strong>Duration:</strong> Approx 3.5 - 4 hours.</li>
                    </ul>

                    <div className="bg-zinc-900 rounded-2xl p-8 text-white mt-12">
                        <h3 className="text-2xl font-bold mb-4">Comparison for a Family of 4</h3>
                        <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                            <div className="bg-zinc-800 p-4 rounded-xl">
                                <div className="text-zinc-400 text-sm mb-1">Train (Economy)</div>
                                <div className="text-2xl font-bold text-vermilion">~480 SAR</div>
                                <div className="text-xs text-zinc-500 mt-2">+ taxi fares to/from stations</div>
                            </div>
                            <div className="bg-zinc-800 p-4 rounded-xl">
                                <div className="text-zinc-400 text-sm mb-1">Flight</div>
                                <div className="text-2xl font-bold text-vermilion">~1200+ SAR</div>
                                <div className="text-xs text-zinc-500 mt-2">+ 2 hours airport time</div>
                            </div>
                            <div className="bg-white text-black p-4 rounded-xl ring-2 ring-vermilion relative">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-vermilion text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Best Value</div>
                                <div className="text-zinc-600 text-sm mb-1">Private SUV</div>
                                <div className="text-2xl font-bold text-black">Fixed Rate</div>
                                <div className="text-xs text-zinc-500 mt-2">Door-to-Door Service</div>
                            </div>
                        </div>
                        <div className="mt-8 text-center">
                            <Link href="/services/dammam-to-riyadh-taxi" className="inline-block bg-vermilion text-white font-bold py-3 px-8 rounded-full hover:bg-red-600 transition-colors">
                                Book Your Ride Now
                            </Link>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}

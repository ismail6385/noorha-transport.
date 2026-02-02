import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, Plane, MapPin, DollarSign, Info } from "lucide-react";

export const metadata = {
    title: "Dammam Airport Parking Guide 2026 | KFIA Parking Rates | Noorha Transport",
    description: "Complete guide to parking at King Fahd International Airport (DMM). Short-term vs Long-term rates, payment methods, and cheaper alternatives.",
};

export default function DammamAirportParkingGuide() {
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
                        <span className="bg-red-50 px-3 py-1 rounded-full">Airport Tips</span>
                        <span className="text-zinc-400 flex items-center gap-1"><Clock className="h-3 w-3" /> 4 min read</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                        Where to Park at King Fahd International Airport (Dammam)
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-zinc-500 pb-4">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Noorha Team</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Jan 10, 2026</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <article className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
                <div className="prose prose-lg prose-red max-w-none text-zinc-600">
                    <p className="lead text-xl text-zinc-900 font-medium mb-8">
                        King Fahd International Airport (KFIA) in Dammam covers a massive area, and navigating its parking options can be confusing. Whether you're dropping someone off or flying out for a week, here is everything you need to know about parking at DMM.
                    </p>

                    <div className="my-10 rounded-2xl overflow-hidden aspect-video relative">
                        <img
                            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
                            alt="Airport Parking"
                            className="object-cover w-full h-full"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <MapPin className="h-6 w-6 text-vermilion" />
                        1. Parking Zones Overview
                    </h2>
                    <p>
                        KFIA has a multi-story car park connected directly to the terminal building. It is divided into three main zones:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Short-Term Parking:</strong> Located on the lower levels, closest to the arrivals and departures halls. Ideal for drop-offs and pick-ups.</li>
                        <li><strong>Long-Term Parking:</strong> Located on the upper levels. Designed for travelers leaving their cars for more than 24 hours.</li>
                        <li><strong>Premium/Valet Parking:</strong> Available directly at the curb for immediate access.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <DollarSign className="h-6 w-6 text-vermilion" />
                        2. Current Parking Rates (2025/2026)
                    </h2>
                    <div className="overflow-hidden rounded-xl border border-zinc-200 my-6">
                        <table className="min-w-full divide-y divide-zinc-200 bg-white text-sm">
                            <thead className="bg-zinc-50">
                                <tr>
                                    <th className="px-4 py-3 text-left font-bold text-black">Duration</th>
                                    <th className="px-4 py-3 text-left font-bold text-black">Short-Term Rate</th>
                                    <th className="px-4 py-3 text-left font-bold text-black">Long-Term Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200">
                                <tr>
                                    <td className="px-4 py-3">First Hour</td>
                                    <td className="px-4 py-3">5 SAR</td>
                                    <td className="px-4 py-3">3 SAR</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3">Each Additional Hour</td>
                                    <td className="px-4 py-3">5 SAR</td>
                                    <td className="px-4 py-3">2 SAR</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3">24 Hours (Max Limit)</td>
                                    <td className="px-4 py-3">120 SAR</td>
                                    <td className="px-4 py-3">50 SAR</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-sm text-zinc-500 italic">
                        *Rates are subject to change. Always check the official signs at the entrance. Lost tickets may incur a penalty fee of 150 SAR.
                    </p>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Info className="h-6 w-6 text-vermilion" />
                        3. Payment Methods
                    </h2>
                    <p>
                        Gone are the days of needing cash coins. You can pay via:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Automated Kiosks:</strong> Located inside the terminal near the elevators. They accept cash and cards (Mada/Visa/Mastercard).</li>
                        <li><strong>Exit Gates:</strong> Most exit barriers are now equipped with contactless card readers for quick exit.</li>
                        <li><strong>Mawqifi App:</strong> You can sometimes pay via the official parking app for smoother exit.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6">
                        The Better Alternative: Skip Parking Entirely
                    </h2>
                    <p>
                        Parking fees add up quickly. A 5-day trip can cost you over <strong>250 SAR</strong> in parking alone, not to mention the fuel and the hassle of finding a spot in the summer heat.
                    </p>
                    <p>
                        <strong>Noorha Transport</strong> offers flat-rate airport transfers from Dammam, Khobar, and Jubail directly to the terminal door.
                    </p>

                    <div className="mt-12 p-8 bg-zinc-100 rounded-2xl border border-zinc-200">
                        <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
                            <Plane className="h-5 w-5 text-vermilion" /> Why Book a Transfer?
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex gap-2">
                                <span className="text-green-600 font-bold">✓</span>
                                <span>Cheaper than long-term parking for trips over 3 days.</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-600 font-bold">✓</span>
                                <span>Door-to-door service (no walking with heavy bags).</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-600 font-bold">✓</span>
                                <span>We track your return flight and wait for you.</span>
                            </li>
                        </ul>
                        <div className="mt-8">
                            <Link href="/services/dammam-airport-taxi" className="inline-block w-full text-center bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-zinc-800 transition-colors">
                                Check Taxi Rates to DMM
                            </Link>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}

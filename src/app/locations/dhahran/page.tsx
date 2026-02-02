import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import { MapPin, Building2, Clock, Car, Phone, ArrowRight, CheckCircle2, Shield, User } from "lucide-react";

export const metadata: Metadata = {
    title: "Taxi Service in Dhahran | Aramco, KFUPM & Ithra Transfers | Noorha Transport",
    description: "Reliable taxi service in Dhahran, Saudi Arabia. Professional transfers for Saudi Aramco, KFUPM, Ithra, and Johns Hopkins Aramco Healthcare. 24/7 service with experienced drivers.",
    keywords: "dhahran taxi, taxi dhahran, aramco taxi, kfupm taxi, ithra taxi, taxi service dhahran, dhahran airport transfer, johns hopkins aramco healthcare taxi",
};

const landmarks = [
    {
        name: "Saudi Aramco HQ",
        description: "The world's largest oil producer headquarters. We provide gate-to-gate service.",
        type: "Corporate"
    },
    {
        name: "Ithra (King Abdulaziz Center)",
        description: "World-class cultural center with museum, library, and theater.",
        type: "Culture"
    },
    {
        name: "KFUPM University",
        description: "King Fahd University of Petroleum and Minerals campus transfers.",
        type: "Education"
    },
    {
        name: "Johns Hopkins Aramco Healthcare",
        description: "Reliable patient and staff transport to JHAH medical center.",
        type: "Healthcare"
    },
    {
        name: "Dhahran Mall",
        description: "Major shopping destination. We provide drop-off and pick-up.",
        type: "Shopping"
    },
    {
        name: "Dhahran Expo",
        description: "Exhibition center for international events and conferences.",
        type: "Events"
    }
];

const routes = [
    { from: "Dhahran", to: "Bahrain", distance: "80 km", time: "1.5 hours", price: "SAR 220" },
    { from: "Dhahran", to: "Dammam Airport (DMM)", distance: "30 km", time: "30 min", price: "SAR 80" },
    { from: "Dhahran", to: "Al Khobar Corniche", distance: "15 km", time: "20 min", price: "SAR 45" },
    { from: "Dhahran", to: "Riyadh", distance: "410 km", time: "4.5 hours", price: "SAR 650" },
    { from: "Dhahran", to: "Jubail", distance: "95 km", time: "1 hour", price: "SAR 250" },
];

const faqs = [
    {
        question: "Can your taxis enter the Saudi Aramco camp?",
        answer: "Access to the Saudi Aramco residential camp is restricted to authorized vehicles. However, we can drop you off at any of the main gates (Main Gate, Khobar Gate, Dammam Gate) or the visitor center. For employees with gate passes, we can arrange authorized vehicles upon request."
    },
    {
        question: "Do you provide taxi service to KFUPM campus?",
        answer: "Yes, we provide taxi service to King Fahd University (KFUPM). We can drop students, faculty, and visitors at the main gates. For campus entry, standard university security protocols apply."
    },
    {
        question: "How far is Dhahran from Dammam Airport?",
        answer: "Dhahran is approximately 30-35 minutes (45 km) from King Fahd International Airport (DMM). We offer fixed-rate airport transfers to and from all Dhahran locations including Aramco and KFUPM."
    },
    {
        question: "Is taxi service available at Ithra?",
        answer: "Yes, we provide reliable pick-up and drop-off services for Ithra (King Abdulaziz Center for World Culture). It's best to book your ride in advance, especially after evening events or concerts."
    },
    {
        question: "Do you offer daily commute contracts for Aramco employees?",
        answer: "Yes, we offer monthly corporate transport contracts for Saudi Aramco and JHAH employees living outside the camp. Contact us for customized monthly packages."
    }
];

export default function DhahranPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-zinc-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070')] opacity-30 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <MapPin className="w-4 h-4" />
                            Premium Service Area
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Taxi Service in <span className="text-vermilion">Dhahran</span>
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Professional transportation for Saudi Aramco, KFUPM, and Ithra. Reliable airport transfers and city rides with experienced drivers.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Taxi in Dhahran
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

            {/* Why Choose Us for Dhahran */}
            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Why Choose Noorha in Dhahran?</h2>
                        <p className="text-zinc-600 max-w-2xl mx-auto">
                            Dhahran requires drivers who know the specific gates, security protocols, and landmarks. We specialize in this area.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <Shield className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Gate Knowledge</h3>
                            <p className="text-zinc-600">
                                Our drivers know all Aramco and KFUPM gates, saving you time and confusion during pick-up and drop-off.
                            </p>
                        </div>
                        <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <Clock className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Punctuality</h3>
                            <p className="text-zinc-600">
                                We understand corporate schedules. Pre-book your ride to ensure you arrive at your meeting or shift on time.
                            </p>
                        </div>
                        <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                <User className="w-6 h-6 text-vermilion" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Professionalism</h3>
                            <p className="text-zinc-600">
                                Clean cars and well-dressed drivers suitable for business transport to Aramco, Techno Valley, and JHAH.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Locations */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Premier Locations We Serve</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {landmarks.map((landmark) => (
                            <div key={landmark.name} className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between mb-4">
                                    <Building2 className="w-8 h-8 text-vermilion" />
                                    <span className="text-xs font-semibold text-vermilion bg-vermilion/10 px-3 py-1 rounded-full">
                                        {landmark.type}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold mb-2">{landmark.name}</h3>
                                <p className="text-zinc-600 text-sm">{landmark.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Dhahran Taxi Fares</h2>
                    <p className="text-zinc-600 text-center mb-12 max-w-2xl mx-auto">
                        Transparent fixed pricing for popular routes.
                    </p>

                    <div className="overflow-x-auto bg-white rounded-2xl border border-zinc-200 shadow-sm">
                        <table className="w-full text-left">
                            <thead className="bg-zinc-50">
                                <tr>
                                    <th className="p-4 font-semibold text-zinc-900">Destination</th>
                                    <th className="p-4 font-semibold text-zinc-900">Distance</th>
                                    <th className="p-4 font-semibold text-zinc-900">Est. Time</th>
                                    <th className="p-4 font-semibold text-vermilion">Price</th>
                                    <th className="p-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200">
                                {routes.map((route) => (
                                    <tr key={route.to} className="hover:bg-zinc-50 transition-colors">
                                        <td className="p-4 font-medium">To {route.to}</td>
                                        <td className="p-4 text-zinc-600">{route.distance}</td>
                                        <td className="p-4 text-zinc-600">{route.time}</td>
                                        <td className="p-4 font-bold text-vermilion">{route.price}</td>
                                        <td className="p-4 text-right">
                                            <Link
                                                href={`/book?from=Dhahran&to=${route.to}`}
                                                className="text-sm font-semibold text-vermilion hover:underline"
                                            >
                                                Book Now
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQ customFaqs={faqs} />

            <Footer />
        </main>
    );
}

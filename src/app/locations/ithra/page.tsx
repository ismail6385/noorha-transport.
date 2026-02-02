import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import { MapPin, Building2, Clock, Car, Phone, ArrowRight, Star, BookOpen, Music, Film, Calendar, Coffee } from "lucide-react";

export const metadata: Metadata = {
    title: "Taxi to Ithra | King Abdulaziz Center for World Culture | Noorha Transport",
    description: "Book reliable taxi service to Ithra (King Abdulaziz Center) in Dhahran. We provide pick-up and drop-off for museum visits, cinema, theater events, and library. Book online.",
    keywords: "ithra taxi, taxi to ithra, king abdulaziz center taxi, ithra dhahran transport, ithra museum taxi, ithra cinema taxi",
};

const attractions = [
    {
        icon: Building2,
        name: "Ithra Museum",
        description: "Four galleries showcasing Saudi heritage, Islamic art, and contemporary culture."
    },
    {
        icon: BookOpen,
        name: "Ithra Library",
        description: "A stunning 4-story library with over 200,000 books and quiet reading spaces."
    },
    {
        icon: Film,
        name: "Ithra Cinema",
        description: "State-of-the-art cinema screening independent films and documentaries."
    },
    {
        icon: Music,
        name: "Ithra Theater",
        description: "World-class performing arts venue hosting operas, orchestras, and plays."
    },
    {
        icon: Calendar,
        name: "Energy Exhibit",
        description: "Interactive science exhibit about oil, energy, and technology."
    },
    {
        icon: Coffee,
        name: "Dining",
        description: "Multiple cafes and restaurants offering fine dining and casual snacks."
    }
];

const schedule = [
    { day: "Monday", hours: "9:00 AM - 10:00 PM" },
    { day: "Tuesday", hours: "9:00 AM - 10:00 PM" },
    { day: "Wednesday", hours: "9:00 AM - 10:00 PM" },
    { day: "Thursday", hours: "9:00 AM - 11:00 PM" },
    { day: "Friday", hours: "4:00 PM - 11:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 11:00 PM" },
    { day: "Sunday", hours: "Closed" },
];

const faqs = [
    {
        question: "Where can the taxi drop me off at Ithra?",
        answer: "We drop passengers directly at the main visitor entrance (Main Gate). This is the closest point to the plaza and main building, saving you a long walk from the parking lots."
    },
    {
        question: "Do I need to book my return ride in advance?",
        answer: "We highly recommend booking your return ride in advance, especially on weekends or after theater shows when demand is high. You can schedule a pickup time with your driver or via WhatsApp."
    },
    {
        question: "Is there an entry fee for Ithra?",
        answer: "Entry to the Ithra center building, library, and plaza is generally free. However, specific exhibitions, cinema screenings, and theater performances require tickets. We recommend checking the official Ithra website for event tickets."
    },
    {
        question: "Can you pick up large groups for school trips?",
        answer: "Yes, we have a fleet of vans and buses suitable for school visits or large group tours to Ithra. Please contact us 2-3 days in advance to arrange group transportation."
    },
    {
        question: "How long does it take to get to Ithra from Dammam?",
        answer: "The drive from Dammam to Ithra takes approximately 20-30 minutes depending on traffic. From Khobar, it's about 15-20 minutes."
    }
];

export default function IthraPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-zinc-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1584285405429-136bf988919c?q=80&w=2070')] opacity-25 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <MapPin className="w-4 h-4" />
                            Cultural Landmark
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Taxi to <span className="text-vermilion">Ithra</span>
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Visit the King Abdulaziz Center for World Culture. Comfortable and reliable transportation for art, culture, and entertainment events.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book?to=Ithra Dhahran"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book Ride to Ithra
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

            {/* Visitor Info & Schedule */}
            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Plan Your Visit</h2>
                            <p className="text-zinc-600 mb-6">
                                Ithra is Saudi Aramco's flagship CSR initiative and the largest cultural center in the Kingdom. Whether you are visiting for a specific event or just exploring, reliable transport is essential.
                            </p>
                            <p className="text-zinc-600 mb-8">
                                Avoid the hassle of parking, which can be far from the entrance on busy days. Our taxis drop you right at the visitor gate.
                            </p>

                            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-vermilion" />
                                    Opening Hours
                                </h3>
                                <div className="space-y-3">
                                    {schedule.map((item) => (
                                        <div key={item.day} className="flex justify-between text-sm py-1 border-b border-zinc-200 last:border-0">
                                            <span className="font-medium">{item.day}</span>
                                            <span className="text-zinc-600">{item.hours}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-900 rounded-3xl p-8 text-white">
                            <h3 className="text-2xl font-bold mb-6">Ride Rates to Ithra</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                                    <div>
                                        <p className="text-lg font-medium">From Dammam</p>
                                        <p className="text-sm text-zinc-400">Standard Sedan</p>
                                    </div>
                                    <p className="text-2xl font-bold text-vermilion">SAR 60</p>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                                    <div>
                                        <p className="text-lg font-medium">From Al Khobar</p>
                                        <p className="text-sm text-zinc-400">Standard Sedan</p>
                                    </div>
                                    <p className="text-2xl font-bold text-vermilion">SAR 50</p>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                                    <div>
                                        <p className="text-lg font-medium">From Airport (DMM)</p>
                                        <p className="text-sm text-zinc-400">Airport Taxi</p>
                                    </div>
                                    <p className="text-2xl font-bold text-vermilion">SAR 100</p>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-zinc-700">
                                    <div>
                                        <p className="text-lg font-medium">Wait & Return</p>
                                        <p className="text-sm text-zinc-400">Includes 2 hours wait</p>
                                    </div>
                                    <p className="text-2xl font-bold text-vermilion">+ SAR 80</p>
                                </div>
                            </div>
                            <Link
                                href="/book"
                                className="block w-full text-center bg-white text-zinc-900 font-bold py-4 rounded-xl mt-8 hover:bg-zinc-100 transition-colors"
                            >
                                Book Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Attractions Grid */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">What to See at Ithra</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {attractions.map((attraction) => (
                            <div key={attraction.name} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                                <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4">
                                    <attraction.icon className="w-6 h-6 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{attraction.name}</h3>
                                <p className="text-zinc-600">{attraction.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQ customFaqs={faqs} />

            <Footer />
        </main>
    );
}

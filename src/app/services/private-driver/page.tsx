import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Link from "next/link";
import { User, Shield, Clock, Car, Phone, ArrowRight, CheckCircle2, Star, MapPin, Coffee, Languages, Shirt } from "lucide-react";

export const metadata: Metadata = {
    title: "Private Driver Service | Hire Personal Chauffeur in Dammam & Khobar",
    description: "Hire a professional private driver in Dammam, Khobar, and Eastern Province. Hourly, daily, and weekly chauffeur services with luxury vehicles. English-speaking drivers available.",
    keywords: "private driver dammam, personal chauffeur khobar, hire driver saudi arabia, hourly driver service, private car with driver, executive transport",
};

const standards = [
    {
        icon: Languages,
        title: "Language Skills",
        description: "Our drivers speak English, Arabic, and Urdu/Hindi to ensure clear communication."
    },
    {
        icon: Shirt,
        title: "Professional Attire",
        description: "Drivers arrive in clean, professional attire or formal uniform upon request."
    },
    {
        icon: Shield,
        title: "Vetted & Trained",
        description: "Background checked, trained in defensive driving, and familiar with all local routes."
    },
    {
        icon: Clock,
        title: "Punctuality Guarantee",
        description: "Driver arrives 15 minutes before your scheduled pickup time."
    }
];

const packages = [
    {
        name: "Business Hourly",
        price: "SAR 100",
        unit: "per hour",
        duration: "Min. 3 Hours",
        features: [
            "Executive Sedan (Camry/Sonata)",
            "Professional Chauffeur",
            "Fuel & Insurance Included",
            "Unlimited stops in city"
        ]
    },
    {
        name: "Full Day City",
        price: "SAR 600",
        unit: "per day",
        duration: "8 Hours",
        features: [
            "Comfort SUV (Inlova/Rush)",
            "City Errands & Meetings",
            "Airport Pickup Included",
            "Fixed Price (No meter)"
        ],
        popular: true
    },
    {
        name: "Luxury VIP",
        price: "SAR 1200",
        unit: "per day",
        duration: "10 Hours",
        features: [
            "Luxury Vehicle (BMW/Lexus)",
            "VIP Chauffeur Service",
            "Premium Amenities",
            "Event Transfer"
        ]
    }
];

const faqs = [
    {
        question: "Do I need to provide food or accommodation for the driver?",
        answer: "For hourly and daily bookings within the city, you do not need to provide food or accommodation. The driver takes care of his own meals. For multi-day trips outside the city (e.g., trip to Riyadh), the client is usually responsible for the driver's accommodation and allowance."
    },
    {
        question: "Can I choose a specific vehicle type?",
        answer: "Yes, we offer a range of vehicles including Standard Sedans, Executive Sedans, Family SUVs, and Luxury cars. You can specify your preference when booking. Prices vary based on the vehicle category."
    },
    {
        question: "Is fuel included in the hourly/daily rate?",
        answer: "Yes, all our prices include fuel, insurance, and the driver's fee. There are no hidden charges. Parking fees or toll gates (if any) are paid by the client."
    },
    {
        question: "How far in advance should I book a private driver?",
        answer: "For guaranteed availability, we recommend booking at least 24 hours in advance. However, we can often accommodate same-day requests with 2-3 hours notice comfortably."
    },
    {
        question: "Do your drivers speak English?",
        answer: "Yes, most of our drivers have a working knowledge of English. If you require a fluent English speaker for a VIP guest or business meeting, please specify this in your booking request."
    }
];

export default function PrivateDriverPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-zinc-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070')] opacity-20 bg-cover bg-center" />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-vermilion/20 text-vermilion px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <User className="w-4 h-4" />
                            Chauffeur Service
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Hire a <span className="text-vermilion">Private Driver</span>
                        </h1>
                        <p className="text-xl text-zinc-300 mb-8">
                            Experience the comfort of a personal chauffeur. Professional drivers for your business meetings, family errands, or daily commute in Dammam and Khobar.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center gap-2 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                            >
                                Book a Driver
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

            {/* Service Standards */}
            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our Driver Standards</h2>
                        <p className="text-zinc-600 max-w-2xl mx-auto">
                            We don't just provide a car; we provide a professional service experience.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {standards.map((std) => (
                            <div key={std.title} className="text-center group">
                                <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-vermilion/10 transition-colors">
                                    <std.icon className="w-8 h-8 text-zinc-900 group-hover:text-vermilion transition-colors" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">{std.title}</h3>
                                <p className="text-sm text-zinc-600">{std.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">Flexible Packages</h2>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {packages.map((pkg) => (
                            <div
                                key={pkg.name}
                                className={`relative bg-white rounded-2xl p-8 border-2 transition-transform hover:-translate-y-1 ${pkg.popular ? 'border-vermilion shadow-lg' : 'border-zinc-100 shadow-sm'
                                    }`}
                            >
                                {pkg.popular && (
                                    <div className="absolute top-0 right-0 bg-vermilion text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-3xl font-bold text-zinc-900">{pkg.price}</span>
                                    <span className="text-zinc-500 text-sm">/ {pkg.duration}</span>
                                </div>
                                <ul className="space-y-4 mb-8">
                                    {pkg.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-sm text-zinc-600">
                                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/book"
                                    className={`block w-full text-center py-3 rounded-xl font-semibold transition-colors ${pkg.popular
                                            ? 'bg-vermilion text-white hover:bg-vermilion/90'
                                            : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
                                        }`}
                                >
                                    Book This Package
                                </Link>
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

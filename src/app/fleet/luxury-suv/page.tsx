import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { Users, Luggage, CheckCircle, Star, ArrowRight, Shield } from "lucide-react";

export const metadata = {
    title: "Luxury SUV - Premium Comfort | Noorha Transport",
    description: "Experience ultimate luxury with our premium SUVs. Perfect for families, groups, and VIP travel across Saudi Arabia and Bahrain."
};

const vehicles = [
    {
        name: "GMC Yukon",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop",
        year: "2021-2024",
        highlight: "Most Popular"
    },
    {
        name: "Chevrolet Tahoe",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop",
        year: "2020-2024",
        highlight: "Premium Choice"
    },
    {
        name: "Toyota Land Cruiser",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=2070&auto=format&fit=crop",
        year: "2019-2023",
        highlight: "Executive"
    }
];

const features = [
    "Premium Leather Seats",
    "Dual Climate Control",
    "Entertainment System",
    "Panoramic Sunroof",
    "Advanced Safety Features",
    "Spacious Interior",
    "Premium Sound System",
    "Ambient Lighting",
    "Power Liftgate",
    "Wireless Charging",
    "WiFi Available",
    "Privacy Glass"
];

const routes = [
    { from: "Dammam", to: "Bahrain", price: "300 SAR" },
    { from: "Khobar", to: "Bahrain", price: "280 SAR" },
    { from: "Dammam", to: "Riyadh", price: "500 SAR" },
    { from: "Jeddah Airport", to: "Makkah", price: "350 SAR" },
];

export default function LuxurySUVPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Fleet", href: "/fleet/" },
                        { label: "Luxury SUV" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Premium Experience
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Luxury SUV
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Travel in ultimate comfort and style. Our luxury SUVs offer premium features, spacious interiors, and top-tier safety for families and VIP travelers.
                                </p>
                                <div className="flex flex-wrap gap-8 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">5-7</div>
                                            <div className="text-sm text-zinc-600">Passengers</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Luggage className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">5-6</div>
                                            <div className="text-sm text-zinc-600">Large Bags</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Star className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">5★</div>
                                            <div className="text-sm text-zinc-600">Luxury Rating</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Luxury SUV
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get VIP Quote
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop"
                                    alt="Luxury SUV"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Available Vehicles */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Our Luxury SUV Fleet</h2>
                            <p className="text-lg text-zinc-600">Premium vehicles for discerning travelers</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {vehicles.map((vehicle, index) => (
                                <div key={index} className="bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-xl transition-shadow">
                                    <div className="relative">
                                        <img src={vehicle.image} alt={vehicle.name} className="w-full h-56 object-cover" />
                                        <div className="absolute top-4 right-4 bg-vermilion text-white px-3 py-1 rounded-full text-xs font-bold">
                                            {vehicle.highlight}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-zinc-900 mb-2">{vehicle.name}</h3>
                                        <p className="text-zinc-600 text-sm mb-4">Model Year: {vehicle.year}</p>
                                        <Link href="/book/" className="text-vermilion font-bold text-sm hover:underline flex items-center gap-1">
                                            Book This Vehicle <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="bg-zinc-50 py-24 border-y border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Premium Features</h2>
                            <p className="text-lg text-zinc-600">Experience luxury in every detail</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Ideal For */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Ideal For</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Family Travel</h3>
                                <p className="text-zinc-600">Spacious and comfortable for families with children and luggage</p>
                            </div>
                            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Star className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">VIP Transfers</h3>
                                <p className="text-zinc-600">Executive travel for business professionals and dignitaries</p>
                            </div>
                            <div className="bg-zinc-50 p-8 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Shield className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Long Distance</h3>
                                <p className="text-zinc-600">Maximum comfort for intercity and cross-border journeys</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sample Pricing */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Sample Pricing</h2>
                            <p className="text-lg text-zinc-600">Premium service at competitive rates</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {routes.map((route, index) => (
                                <div key={index} className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-md transition-shadow">
                                    <div className="text-sm text-zinc-500 mb-2">From</div>
                                    <div className="font-bold text-lg text-zinc-900 mb-1">{route.from}</div>
                                    <div className="text-sm text-zinc-500 mb-2">To</div>
                                    <div className="font-bold text-lg text-zinc-900 mb-4">{route.to}</div>
                                    <div className="text-2xl font-bold text-vermilion">{route.price}</div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-zinc-500 text-sm mt-8">*Prices may vary based on time and demand. Contact us for exact quotes.</p>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Experience Luxury Travel</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Book our premium SUVs for an unforgettable journey in comfort and style.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Luxury SUV
                            </Link>
                            <Link href="/fleet/" className="rounded-full bg-transparent border-2 border-white px-8 py-3.5 text-base font-bold text-white hover:bg-white hover:text-vermilion transition-all">
                                View All Vehicles
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

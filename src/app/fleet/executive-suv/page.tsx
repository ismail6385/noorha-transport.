import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { Users, Luggage, CheckCircle, Star, ArrowRight, Briefcase } from "lucide-react";

export const metadata = {
    title: "Executive SUV - Business Class Travel | Noorha Transport",
    description: "Premium executive SUVs for business travelers and corporate clients. Professional chauffeur service across Saudi Arabia."
};

const vehicles = [
    {
        name: "Chevrolet Suburban",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=2070&auto=format&fit=crop",
        year: "2021-2024",
        highlight: "Executive Choice"
    },
    {
        name: "GMC Yukon Denali",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop",
        year: "2022-2024",
        highlight: "Premium"
    },
    {
        name: "Cadillac Escalade",
        image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?q=80&w=2070&auto=format&fit=crop",
        year: "2020-2023",
        highlight: "Luxury"
    }
];

const features = [
    "Executive Leather Seats",
    "Multi-Zone Climate Control",
    "Premium Entertainment System",
    "Massage Seats (Select Models)",
    "Advanced Driver Assistance",
    "Heads-Up Display",
    "Premium Bose Sound",
    "Ambient Lighting",
    "Power Everything",
    "Wireless Charging",
    "WiFi Hotspot",
    "Privacy Partition Available",
    "Refrigerated Console",
    "Rear Seat Entertainment",
    "Adaptive Cruise Control",
    "360° Camera System"
];

const routes = [
    { from: "Dammam", to: "Bahrain", price: "350 SAR" },
    { from: "Khobar", to: "Bahrain", price: "330 SAR" },
    { from: "Dammam", to: "Riyadh", price: "600 SAR" },
    { from: "Jeddah Airport", to: "Makkah", price: "400 SAR" },
];

export default function ExecutiveSUVPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Fleet", href: "/fleet/" },
                        { label: "Executive SUV" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Business Class
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Executive SUV
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    The pinnacle of business travel. Our executive SUVs combine luxury, technology, and professionalism for corporate clients and VIP travelers.
                                </p>
                                <div className="flex flex-wrap gap-8 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">6-7</div>
                                            <div className="text-sm text-zinc-600">Passengers</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Luggage className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">6-8</div>
                                            <div className="text-sm text-zinc-600">Large Bags</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Star className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">5★</div>
                                            <div className="text-sm text-zinc-600">Executive Class</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Executive SUV
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Corporate Inquiry
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=2070&auto=format&fit=crop"
                                    alt="Executive SUV"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Executive Fleet Selection</h2>
                            <p className="text-lg text-zinc-600">Top-tier vehicles for business excellence</p>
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
                                            Reserve This Vehicle <ArrowRight className="h-4 w-4" />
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Executive Features</h2>
                            <p className="text-lg text-zinc-600">Every detail designed for business travelers</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Corporate Benefits */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Corporate Benefits</h2>
                            <p className="text-lg text-zinc-600">Tailored for business needs</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                                <Briefcase className="h-10 w-10 text-vermilion mb-4" />
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Professional Chauffeurs</h3>
                                <p className="text-zinc-600 text-sm">Trained in corporate etiquette and discretion</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                                <Star className="h-10 w-10 text-vermilion mb-4" />
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Priority Service</h3>
                                <p className="text-zinc-600 text-sm">Guaranteed availability for corporate clients</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                                <CheckCircle className="h-10 w-10 text-vermilion mb-4" />
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Monthly Packages</h3>
                                <p className="text-zinc-600 text-sm">Special rates for regular business travel</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                                <Users className="h-10 w-10 text-vermilion mb-4" />
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Group Coordination</h3>
                                <p className="text-zinc-600 text-sm">Multiple vehicles for corporate events</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sample Pricing */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Sample Pricing</h2>
                            <p className="text-lg text-zinc-600">Premium executive service rates</p>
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
                        <p className="text-center text-zinc-500 text-sm mt-8">*Corporate rates and monthly packages available. Contact us for custom quotes.</p>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Elevate Your Business Travel</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Experience executive-class transportation with our premium SUV fleet.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Executive SUV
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

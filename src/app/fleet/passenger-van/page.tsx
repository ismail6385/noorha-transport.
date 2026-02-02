import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { Users, Luggage, CheckCircle, ArrowRight, Heart } from "lucide-react";

export const metadata = {
    title: "Passenger Van - Group Transport | Noorha Transport",
    description: "Spacious passenger vans for large groups, families, and Umrah travelers. Comfortable seating for up to 10 passengers across Saudi Arabia."
};

const vehicles = [
    {
        name: "Toyota Hiace",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop",
        year: "2019-2023",
        capacity: "10 Passengers"
    },
    {
        name: "Hyundai H1",
        image: "https://images.unsplash.com/photo-1527786356703-4b100091cd2c?q=80&w=2069&auto=format&fit=crop",
        year: "2020-2024",
        capacity: "9 Passengers"
    },
    {
        name: "Mercedes Sprinter",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2070&auto=format&fit=crop",
        year: "2021-2024",
        capacity: "12 Passengers"
    }
];

const features = [
    "High Capacity Seating",
    "Air Conditioning",
    "Comfortable Seats",
    "Ample Luggage Space",
    "USB Charging Ports",
    "Audio System",
    "Sliding Doors",
    "Easy Access Steps",
    "Safety Features",
    "Regular Maintenance",
    "Clean Interior",
    "Professional Driver"
];

const routes = [
    { from: "Dammam", to: "Bahrain", price: "400 SAR" },
    { from: "Jeddah Airport", to: "Makkah", price: "350 SAR" },
    { from: "Makkah", to: "Madinah", price: "600 SAR" },
    { from: "Dammam", to: "Riyadh", price: "700 SAR" },
];

export default function PassengerVanPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Fleet", href: "/fleet/" },
                        { label: "Passenger Van" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Perfect for Groups
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Passenger Van
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Spacious and comfortable transportation for large groups, families, and Umrah travelers. Travel together in comfort and convenience.
                                </p>
                                <div className="flex flex-wrap gap-8 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">9-12</div>
                                            <div className="text-sm text-zinc-600">Passengers</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Luggage className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">8-10</div>
                                            <div className="text-sm text-zinc-600">Large Bags</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Passenger Van
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Group Quote
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
                                    alt="Passenger Van"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Our Passenger Van Fleet</h2>
                            <p className="text-lg text-zinc-600">Reliable vans for group transportation</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {vehicles.map((vehicle, index) => (
                                <div key={index} className="bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-xl transition-shadow">
                                    <div className="relative">
                                        <img src={vehicle.image} alt={vehicle.name} className="w-full h-56 object-cover" />
                                        <div className="absolute top-4 right-4 bg-vermilion text-white px-3 py-1 rounded-full text-xs font-bold">
                                            {vehicle.capacity}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-zinc-900 mb-2">{vehicle.name}</h3>
                                        <p className="text-zinc-600 text-sm mb-4">Model Year: {vehicle.year}</p>
                                        <Link href="/book/" className="text-vermilion font-bold text-sm hover:underline flex items-center gap-1">
                                            Book This Van <ArrowRight className="h-4 w-4" />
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Van Features</h2>
                            <p className="text-lg text-zinc-600">Comfort and convenience for group travel</p>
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Perfect For</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Heart className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Umrah Groups</h3>
                                <p className="text-zinc-600 text-sm">Comfortable transport for pilgrims and religious tours</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Family Gatherings</h3>
                                <p className="text-zinc-600 text-sm">Perfect for extended families traveling together</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Users className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Corporate Events</h3>
                                <p className="text-zinc-600 text-sm">Team outings and business group transfers</p>
                            </div>
                            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200 text-center">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Luggage className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Airport Transfers</h3>
                                <p className="text-zinc-600 text-sm">Large groups with luggage to/from airports</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sample Pricing */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Sample Pricing</h2>
                            <p className="text-lg text-zinc-600">Competitive rates for group transportation</p>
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
                        <p className="text-center text-zinc-500 text-sm mt-8">*Prices for full van capacity. Contact us for exact quotes and group discounts.</p>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Travel Together in Comfort</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Book our spacious passenger vans for your group's next journey.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Passenger Van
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

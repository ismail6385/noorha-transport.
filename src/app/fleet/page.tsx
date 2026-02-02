import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { Users, Luggage, Shield, Star, CheckCircle } from "lucide-react";

export const metadata = {
    title: "Our Fleet - Premium Vehicles | Noorha Transport",
    description: "Explore our fleet of premium sedans, SUVs, and vans. All vehicles are well-maintained, comfortable, and perfect for your journey across Saudi Arabia and Bahrain."
};

const fleet = [
    {
        name: "Toyota Camry",
        category: "Premium Sedan",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=2070&auto=format&fit=crop",
        passengers: 4,
        luggage: 3,
        features: ["Leather Seats", "Climate Control", "Bluetooth Audio", "USB Charging"],
        description: "Perfect for business travelers and couples. Smooth ride with excellent fuel efficiency.",
        popular: true,
    },
    {
        name: "GMC Yukon",
        category: "Luxury SUV",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop",
        passengers: 7,
        luggage: 5,
        features: ["Premium Leather", "Dual AC", "Entertainment System", "Spacious Interior"],
        description: "Ideal for families and groups. Maximum comfort for long-distance journeys.",
        popular: true,
    },
    {
        name: "Hyundai Sonata",
        category: "Executive Sedan",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2070&auto=format&fit=crop",
        passengers: 4,
        luggage: 3,
        features: ["Comfortable Seats", "AC", "Audio System", "Safety Features"],
        description: "Reliable and comfortable for city transfers and airport pickups.",
        popular: false,
    },
    {
        name: "Toyota Hiace",
        category: "Passenger Van",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop",
        passengers: 10,
        luggage: 8,
        features: ["High Capacity", "AC", "Comfortable Seating", "Ample Storage"],
        description: "Perfect for large groups, family gatherings, and Umrah trips.",
        popular: false,
    },
    {
        name: "Chevrolet Tahoe",
        category: "Premium SUV",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop",
        passengers: 7,
        luggage: 5,
        features: ["Luxury Interior", "Advanced Safety", "Entertainment", "Premium Sound"],
        description: "Top-tier comfort and safety for VIP transfers and executive travel.",
        popular: true,
    },
    {
        name: "Kia Optima",
        category: "Standard Sedan",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=2127&auto=format&fit=crop",
        passengers: 4,
        luggage: 2,
        features: ["Efficient", "AC", "Comfortable", "Modern Design"],
        description: "Economical choice for solo travelers and short trips.",
        popular: false,
    },
];

export default function FleetPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[{ label: "Our Fleet" }]} />
                </div>

                <div className="bg-zinc-50 py-24 sm:py-32 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">Our Premium Fleet</h1>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                Choose from our diverse range of well-maintained vehicles. Every car in our fleet is regularly serviced, sanitized, and equipped for your comfort.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Fleet Stats */}
                <div className="py-16 bg-white border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold text-vermilion mb-2">20+</div>
                                <div className="text-zinc-600">Vehicles</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-vermilion mb-2">100%</div>
                                <div className="text-zinc-600">Insured</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-vermilion mb-2">24/7</div>
                                <div className="text-zinc-600">Available</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-vermilion mb-2">5★</div>
                                <div className="text-zinc-600">Rated</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Browse by Category */}
                <div className="py-24 bg-zinc-50 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Browse by Category</h2>
                            <p className="text-lg text-zinc-600">Find the perfect vehicle type for your journey</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <Link href="/fleet/economy-sedan/" className="group bg-white p-8 rounded-xl border border-zinc-200 hover:shadow-xl transition-all">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-vermilion/20 transition-colors">
                                    <Users className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-2">Economy Sedan</h3>
                                <p className="text-zinc-600 text-sm mb-4">Affordable comfort for 4 passengers</p>
                                <div className="text-vermilion font-bold text-sm group-hover:underline">View Details →</div>
                            </Link>
                            <Link href="/fleet/luxury-suv/" className="group bg-white p-8 rounded-xl border border-zinc-200 hover:shadow-xl transition-all">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-vermilion/20 transition-colors">
                                    <Star className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-2">Luxury SUV</h3>
                                <p className="text-zinc-600 text-sm mb-4">Premium experience for 5-7 passengers</p>
                                <div className="text-vermilion font-bold text-sm group-hover:underline">View Details →</div>
                            </Link>
                            <Link href="/fleet/executive-suv/" className="group bg-white p-8 rounded-xl border border-zinc-200 hover:shadow-xl transition-all">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-vermilion/20 transition-colors">
                                    <Shield className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-2">Executive SUV</h3>
                                <p className="text-zinc-600 text-sm mb-4">Business class for 6-7 passengers</p>
                                <div className="text-vermilion font-bold text-sm group-hover:underline">View Details →</div>
                            </Link>
                            <Link href="/fleet/passenger-van/" className="group bg-white p-8 rounded-xl border border-zinc-200 hover:shadow-xl transition-all">
                                <div className="bg-vermilion/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-vermilion/20 transition-colors">
                                    <Luggage className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-2">Passenger Van</h3>
                                <p className="text-zinc-600 text-sm mb-4">Group transport for 9-12 passengers</p>
                                <div className="text-vermilion font-bold text-sm group-hover:underline">View Details →</div>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Fleet Grid */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {fleet.map((vehicle, index) => (
                                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-zinc-200 hover:shadow-xl transition-shadow">
                                    <div className="relative">
                                        {vehicle.popular && (
                                            <div className="absolute top-4 right-4 bg-vermilion text-white px-4 py-1.5 rounded-full text-sm font-bold z-10">
                                                Popular Choice
                                            </div>
                                        )}
                                        <img
                                            src={vehicle.image}
                                            alt={vehicle.name}
                                            className="w-full h-64 object-cover"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-zinc-900">{vehicle.name}</h3>
                                                <p className="text-vermilion font-semibold">{vehicle.category}</p>
                                            </div>
                                        </div>

                                        <p className="text-zinc-600 mb-6">{vehicle.description}</p>

                                        <div className="flex gap-6 mb-6 pb-6 border-b border-zinc-200">
                                            <div className="flex items-center gap-2">
                                                <Users className="h-5 w-5 text-vermilion" />
                                                <span className="text-zinc-900 font-semibold">{vehicle.passengers} Passengers</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Luggage className="h-5 w-5 text-vermilion" />
                                                <span className="text-zinc-900 font-semibold">{vehicle.luggage} Bags</span>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <h4 className="font-bold text-zinc-900 mb-3 flex items-center gap-2">
                                                <Star className="h-4 w-4 text-vermilion" />
                                                Features
                                            </h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                {vehicle.features.map((feature, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-sm text-zinc-600">
                                                        <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                                                        <span>{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <Link href="/book/" className="block w-full text-center rounded-full bg-vermilion px-6 py-3 text-base font-bold text-white hover:bg-[#e64500] transition-all">
                                            Book This Vehicle
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Safety & Maintenance */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Safety & Maintenance</h2>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                Your safety is our top priority. Every vehicle undergoes rigorous checks.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-xl border border-zinc-200">
                                <Shield className="h-12 w-12 text-vermilion mb-4" />
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Regular Inspections</h3>
                                <p className="text-zinc-600">All vehicles undergo monthly safety inspections and maintenance checks to ensure optimal performance.</p>
                            </div>
                            <div className="bg-white p-8 rounded-xl border border-zinc-200">
                                <CheckCircle className="h-12 w-12 text-vermilion mb-4" />
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Insurance Coverage</h3>
                                <p className="text-zinc-600">Comprehensive insurance coverage for all passengers and vehicles, giving you peace of mind.</p>
                            </div>
                            <div className="bg-white p-8 rounded-xl border border-zinc-200">
                                <Star className="h-12 w-12 text-vermilion mb-4" />
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Professional Drivers</h3>
                                <p className="text-zinc-600">Experienced, licensed drivers who know the routes and prioritize your comfort and safety.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Book Your Ride?</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Choose your preferred vehicle and enjoy a premium travel experience.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Now
                            </Link>
                            <Link href="/services/" className="rounded-full bg-transparent border-2 border-white px-8 py-3.5 text-base font-bold text-white hover:bg-white hover:text-vermilion transition-all">
                                View Services
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

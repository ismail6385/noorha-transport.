import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { Users, Luggage, CheckCircle, Star, ArrowRight } from "lucide-react";

export const metadata = {
    title: "Economy Sedan - Affordable Taxi Service | Noorha Transport",
    description: "Book our economy sedans for affordable and comfortable travel across Saudi Arabia. Perfect for solo travelers and couples. Starting from 150 SAR."
};

const vehicles = [
    {
        name: "Toyota Camry",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=2070&auto=format&fit=crop",
        year: "2020-2023",
    },
    {
        name: "Hyundai Sonata",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2070&auto=format&fit=crop",
        year: "2019-2023",
    },
    {
        name: "Kia Optima",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=2127&auto=format&fit=crop",
        year: "2018-2022",
    }
];

const features = [
    "Air Conditioning",
    "Comfortable Cloth Seats",
    "Bluetooth Audio System",
    "USB Charging Ports",
    "Spacious Trunk",
    "Fuel Efficient",
    "Well Maintained",
    "Professional Driver"
];

const routes = [
    { from: "Dammam", to: "Bahrain", price: "200 SAR" },
    { from: "Khobar", to: "Bahrain", price: "180 SAR" },
    { from: "Dammam", to: "Riyadh", price: "350 SAR" },
    { from: "Jeddah Airport", to: "Makkah", price: "250 SAR" },
];

export default function EconomySedanPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Fleet", href: "/fleet/" },
                        { label: "Economy Sedan" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Most Popular Choice
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Economy Sedan
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Affordable and comfortable transportation for your daily needs. Perfect for solo travelers, couples, and business trips.
                                </p>
                                <div className="flex flex-wrap gap-8 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Users className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">4</div>
                                            <div className="text-sm text-zinc-600">Passengers</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Luggage className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="text-2xl font-bold text-zinc-900">2-3</div>
                                            <div className="text-sm text-zinc-600">Large Bags</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Now
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get Quote on WhatsApp
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=2070&auto=format&fit=crop"
                                    alt="Economy Sedan"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Available Economy Sedans</h2>
                            <p className="text-lg text-zinc-600">Choose from our well-maintained fleet of economy vehicles</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {vehicles.map((vehicle, index) => (
                                <div key={index} className="bg-white rounded-xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-shadow">
                                    <img src={vehicle.image} alt={vehicle.name} className="w-full h-48 object-cover" />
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Standard Features</h2>
                            <p className="text-lg text-zinc-600">Every economy sedan comes equipped with</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sample Pricing */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Sample Pricing</h2>
                            <p className="text-lg text-zinc-600">Transparent pricing for popular routes</p>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Book an Economy Sedan?</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Affordable comfort for your journey. Book now and travel with confidence.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Now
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

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { MapPin, Car, Clock, Star, CheckCircle, Phone } from "lucide-react";

export const metadata = {
    title: "Taxi from Eastern Province to Riyadh | Intercity Transfer | Noorha Transport",
    description: "Professional taxi service from Dammam, Khobar, Jubail to Riyadh. Comfortable intercity travel. 24/7 availability. Book your Riyadh transfer now."
};

const routes = [
    {
        from: "Dammam",
        duration: "4-5 hours",
        distance: "~400 km",
        link: "/services/dammam-to-riyadh-taxi"
    },
    {
        from: "Khobar",
        duration: "4.5-5.5 hours",
        distance: "~420 km",
        link: "/services/khobar-to-riyadh-taxi"
    },
    {
        from: "Jubail",
        duration: "3.5-4.5 hours",
        distance: "~350 km",
        link: "/services/jubail-to-riyadh-taxi"
    }
];

const features = [
    "Experienced Highway Drivers",
    "24/7 Availability",
    "Comfortable Vehicles",
    "Rest Stop Breaks",
    "All Vehicle Types",
    "Door-to-Door Service",
    "Professional Service",
    "Competitive Rates"
];

export default function RiyadhPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Locations", href: "/locations/" },
                        { label: "Riyadh" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Capital City
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Taxi to Riyadh from Eastern Province
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional intercity taxi service from Dammam, Khobar, and Jubail to Riyadh. Comfortable journey with experienced drivers who know the highway routes well.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">3.5-5.5 Hours</div>
                                            <div className="text-sm text-zinc-600">Journey Time</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Star className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Professional</div>
                                            <div className="text-sm text-zinc-600">Highway Drivers</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Riyadh Transfer
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get Quote on WhatsApp
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?q=80&w=2070&auto=format&fit=crop"
                                    alt="Riyadh Skyline"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Routes to Riyadh */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Routes to Riyadh</h2>
                            <p className="text-lg text-zinc-600">Choose your starting point in the Eastern Province</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {routes.map((route, index) => (
                                <Link key={index} href={route.link} className="group bg-white p-8 rounded-xl border-2 border-zinc-200 hover:border-vermilion hover:shadow-lg transition-all">
                                    <div className="text-center">
                                        <Car className="h-12 w-12 text-vermilion mx-auto mb-4" />
                                        <h3 className="font-bold text-2xl text-zinc-900 mb-2">{route.from}</h3>
                                        <div className="text-vermilion font-bold text-lg mb-4">→ Riyadh</div>
                                        <div className="space-y-2 text-sm text-zinc-600">
                                            <div className="flex items-center justify-center gap-2">
                                                <Clock className="h-4 w-4" />
                                                <span>{route.duration}</span>
                                            </div>
                                            <div className="flex items-center justify-center gap-2">
                                                <MapPin className="h-4 w-4" />
                                                <span>{route.distance}</span>
                                            </div>
                                        </div>
                                        <div className="mt-6">
                                            <span className="text-vermilion font-bold group-hover:underline">Book Now →</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="bg-zinc-50 py-24 border-y border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Service Features</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* About Riyadh */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-6">About Riyadh</h2>
                                <div className="space-y-4 text-zinc-600">
                                    <p>
                                        Riyadh is the capital and largest city of Saudi Arabia, located in the central region of the country. It's the political, administrative, and financial center of the kingdom.
                                    </p>
                                    <p>
                                        The city is a major business hub with modern infrastructure, shopping malls, restaurants, and cultural attractions. Many people from the Eastern Province travel to Riyadh for business, government services, or leisure.
                                    </p>
                                    <p>
                                        Our intercity taxi service provides comfortable and reliable transportation from Dammam, Khobar, and Jubail to Riyadh.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <h3 className="text-2xl font-bold text-zinc-900 mb-6">What's Included</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Professional experienced driver</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Comfortable air-conditioned vehicle</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Rest stops for prayer/refreshments</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Door-to-door service</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Luggage assistance</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">24/7 customer support</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <Car className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Riyadh Transfer</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Comfortable intercity travel from Eastern Province to Riyadh. Available 24/7.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Book Now
                            </Link>
                            <a href="tel:+966562471583" className="rounded-full bg-transparent border-2 border-white px-8 py-3.5 text-base font-bold text-white hover:bg-white hover:text-vermilion transition-all flex items-center justify-center gap-2">
                                <Phone className="h-5 w-5" />
                                Call +966 56 247 1583
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

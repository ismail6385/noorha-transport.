import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { MapPin, Car, Clock, Star, CheckCircle, Phone } from "lucide-react";

export const metadata = {
    title: "Taxi Service in Jubail | Airport Transfer & City Rides | Noorha Transport",
    description: "Professional taxi service in Jubail. Airport transfers, intercity travel to Riyadh & Bahrain. 24/7 availability. Book your Jubail taxi now."
};

const services = [
    {
        title: "Jubail to Bahrain",
        description: "Cross-border taxi service via King Fahd Causeway",
        duration: "2-2.5 hours",
        link: "/services/jubail-to-bahrain-taxi"
    },
    {
        title: "Jubail to Riyadh",
        description: "Comfortable intercity transfer to the capital",
        duration: "3.5-4.5 hours",
        link: "/services/jubail-to-riyadh-taxi"
    },
    {
        title: "Jubail City Rides",
        description: "Local transportation within Jubail",
        duration: "As needed",
        link: "/book/"
    },
    {
        title: "Corporate Transport",
        description: "Business travel solutions for companies",
        duration: "Flexible",
        link: "/services/corporate-transport"
    }
];

const features = [
    "24/7 Availability",
    "Professional Drivers",
    "All Vehicle Types",
    "Airport Transfers",
    "Intercity Travel",
    "Corporate Accounts",
    "Border Crossing Expertise",
    "Competitive Rates"
];

export default function JubailPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Locations", href: "/locations/" },
                        { label: "Jubail" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Industrial City
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Taxi Service in Jubail
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional taxi and chauffeur service in Jubail Industrial City. Serving both Jubail Industrial and Jubail Al-Balad with reliable transportation to Bahrain, Riyadh, and across the Eastern Province.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">24/7 Service</div>
                                            <div className="text-sm text-zinc-600">Always Available</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Star className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Top Rated</div>
                                            <div className="text-sm text-zinc-600">Professional Drivers</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Jubail Taxi
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        WhatsApp Booking
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop"
                                    alt="Jubail City"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services from Jubail */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Popular Routes from Jubail</h2>
                            <p className="text-lg text-zinc-600">Professional taxi service to major destinations</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {services.map((service, index) => (
                                <Link key={index} href={service.link} className="group bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg transition-all hover:border-vermilion">
                                    <Car className="h-10 w-10 text-vermilion mb-4" />
                                    <h3 className="font-bold text-lg text-zinc-900 mb-2 group-hover:text-vermilion transition-colors">{service.title}</h3>
                                    <p className="text-zinc-600 text-sm mb-3">{service.description}</p>
                                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                                        <Clock className="h-4 w-4" />
                                        <span>{service.duration}</span>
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Why Choose Our Jubail Taxi Service?</h2>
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

                {/* About Jubail */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-6">About Jubail</h2>
                                <div className="space-y-4 text-zinc-600">
                                    <p>
                                        Jubail is a major industrial city in the Eastern Province of Saudi Arabia, known for its petrochemical industry and port facilities.
                                    </p>
                                    <p>
                                        The city consists of Jubail Industrial City and the old town of Al Jubail (Jubail Al-Balad). It's a key economic hub with many international companies and expatriate workers.
                                    </p>
                                    <p>
                                        Our taxi service covers both areas and provides reliable transportation for residents, workers, and visitors.
                                    </p>
                                </div>
                            </div>
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <h3 className="text-2xl font-bold text-zinc-900 mb-6">Service Areas in Jubail</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-vermilion mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Jubail Industrial City</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-vermilion mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Jubail Al-Balad (Old Town)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-vermilion mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Fanateer Beach</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-vermilion mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Industrial Compounds</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-vermilion mt-0.5 flex-shrink-0" />
                                        <span className="text-zinc-700">Residential Areas</span>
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
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Jubail Taxi Now</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Professional taxi service in Jubail. Available 24/7 for all your transportation needs.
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

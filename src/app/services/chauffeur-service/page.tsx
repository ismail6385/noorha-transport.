import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { UserCheck, Clock, Shield, Star, CheckCircle, Phone, Calendar, MapPin } from "lucide-react";

export const metadata = {
    title: "Professional Chauffeur Service | Driver with Car | Noorha Transport",
    description: "Premium chauffeur-driven car service in Saudi Arabia. Professional drivers with luxury vehicles for hourly, daily, and monthly bookings. Never drive yourself again."
};

const services = [
    {
        title: "Hourly Chauffeur",
        description: "Professional driver with vehicle for flexible hourly bookings",
        duration: "Minimum 4 hours",
        ideal: "Business meetings, shopping trips, city tours"
    },
    {
        title: "Daily Chauffeur",
        description: "Full-day driver service for extended needs",
        duration: "8-12 hours",
        ideal: "Corporate events, family outings, sightseeing"
    },
    {
        title: "Monthly Chauffeur",
        description: "Dedicated driver and vehicle for regular requirements",
        duration: "Full month",
        ideal: "Executives, families, regular business travel"
    },
    {
        title: "Airport Chauffeur",
        description: "Professional meet & greet with luxury vehicle",
        duration: "Per transfer",
        ideal: "Airport pickups, business arrivals, VIP guests"
    }
];

const driverQualities = [
    "Licensed & Experienced",
    "Background Checked",
    "Professional Attire",
    "Multilingual (Arabic, English, Urdu)",
    "Route Knowledge",
    "Courteous & Discreet",
    "Defensive Driving",
    "Customer Service Trained"
];

const vehicleFeatures = [
    "Premium Sedans & SUVs",
    "Well-Maintained Fleet",
    "Air Conditioned",
    "Leather Interiors",
    "GPS Equipped",
    "Fully Insured",
    "Clean & Sanitized",
    "Complimentary Water"
];

const faqs = [
    {
        question: "How do you charge for chauffeur services?",
        answer: "We offer flexible pricing options: hourly rates (minimum 4 hours), full-day rates (8-12 hours), and monthly contracts. Prices depend on the vehicle class selected."
    },
    {
        question: "Are fuel and insurance included?",
        answer: "Yes, all our prices are all-inclusive. Fuel, insurance, driver's salary, and vehicle maintenance are covered. You only pay the quoted price."
    },
    {
        question: "Can I book a driver for intercity travel?",
        answer: "Absolutely. Our chauffeurs can take you from city to city (e.g., Dammam to Riyadh). Intercity trips are usually priced as valid flat rates or daily packages."
    },
    {
        question: "Do the drivers speak English?",
        answer: "Yes, our professional chauffeurs are multilingual, speaking fluent Arabic, English, and often Urdu/Hindi to ensure clear communication."
    },
    {
        question: "What happens if the car breaks down?",
        answer: "We maintain a premium fleet to minimize issues. In the unlikely event of a breakdown, we guarantee an immediate replacement vehicle."
    },
    {
        question: "Do you provide service for corporate events?",
        answer: "Yes, we specialize in corporate transport logistics for events, conferences, and delegations. We can coordinate a fleet of vehicles for your team."
    }
];

export default function ChauffeurServicePage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Chauffeur Service" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Driver with Vehicle
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Professional Chauffeur Service
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Enjoy the luxury of being driven in premium vehicles by professional, experienced chauffeurs. Perfect for those who prefer not to drive themselves.
                                </p>
                                <div className="bg-white p-6 rounded-xl border border-zinc-200 mb-8">
                                    <div className="flex items-start gap-4">
                                        <UserCheck className="h-8 w-8 text-vermilion flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-zinc-900 mb-2">What You Get:</h3>
                                            <ul className="space-y-2 text-zinc-600">
                                                <li>✓ Professional licensed driver</li>
                                                <li>✓ Premium vehicle (Sedan/SUV/Van)</li>
                                                <li>✓ Fuel & maintenance included</li>
                                                <li>✓ Insurance coverage</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Chauffeur Service
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get Quote
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop"
                                    alt="Professional Chauffeur"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Chauffeur Service Options</h2>
                            <p className="text-lg text-zinc-600">Flexible packages to suit your needs</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {services.map((service, index) => (
                                <div key={index} className="bg-white p-8 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow">
                                    <h3 className="font-bold text-2xl text-zinc-900 mb-3">{service.title}</h3>
                                    <p className="text-zinc-600 mb-6">{service.description}</p>
                                    <div className="mb-6 pb-6 border-b border-zinc-200">
                                        <div className="flex justify-between mb-4">
                                            <span className="text-zinc-500">Duration:</span>
                                            <span className="font-semibold text-zinc-900">{service.duration}</span>
                                        </div>
                                        <div className="bg-vermilion/10 p-4 rounded-lg text-center">
                                            <div className="font-bold text-vermilion">Contact for Custom Quote</div>
                                        </div>
                                    </div>
                                    <div className="bg-zinc-50 p-4 rounded-lg">
                                        <div className="text-sm text-zinc-500 mb-1">Ideal for:</div>
                                        <div className="text-sm text-zinc-900 font-medium">{service.ideal}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Driver & Vehicle Features */}
                <div className="bg-zinc-50 py-24 border-y border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-8">Our Professional Drivers</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {driverQualities.map((quality, index) => (
                                        <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                            <span className="text-zinc-900 font-medium text-sm">{quality}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-8">Premium Vehicles</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {vehicleFeatures.map((feature, index) => (
                                        <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                            <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                            <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* SEO Content - Benefits */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Key Benefits of Hiring a Professional Chauffeur</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                elevate your travel experience with reliability, privacy, and comfort.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Productivity & Focus</h3>
                                <p className="text-zinc-600">
                                    Turn travel time into work time. prepare for meetings, make calls, or relax in the back seat while our professional driver navigates traffic and parking.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Premium Image</h3>
                                <p className="text-zinc-600">
                                    Arrive in style. Our fleet of immaculate luxury vehicles and uniformed chauffeurs ensures you make the right impression for business meetings and VIP events.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Stress-Free Logistics</h3>
                                <p className="text-zinc-600">
                                    Forget GPS struggles and parking hunts. Our drivers know the best routes across the Eastern Province and Riyadh, ensuring punctual arrivals every time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How It Works */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">How It Works</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Choose Service</h3>
                                <p className="text-zinc-600 text-sm">Select hourly, daily, or monthly chauffeur service</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Book & Confirm</h3>
                                <p className="text-zinc-600 text-sm">Provide details and receive confirmation</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Driver Arrives</h3>
                                <p className="text-zinc-600 text-sm">Professional chauffeur with premium vehicle</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Enjoy Your Ride</h3>
                                <p className="text-zinc-600 text-sm">Relax while we handle the driving</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Service Tips */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for Hiring a Chauffeur Service</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Get the most out of your premium driver service
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Define Your Itinerary</h3>
                                    <p className="text-zinc-600">
                                        For hourly bookings, having a clear schedule helps the driver plan the most efficient routes, saving you time and avoiding traffic bottlenecks.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">2</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Select the Right Vehicle</h3>
                                    <p className="text-zinc-600">
                                        Consider your party size and luggage. A sedan is great for solo execs, but an SUV or Van is better for teams or airport transfers with bags.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Book Early for Events</h3>
                                    <p className="text-zinc-600">
                                        During major conferences or holiday seasons in Saudi Arabia, high-end vehicles get booked out fast. Reserve your ride at least 48 hours ahead.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Communicate Preferences</h3>
                                    <p className="text-zinc-600">
                                        Don't hesitate to ask for your preferred cabin temperature, music choice, or a quiet ride. Our chauffeurs are trained to accommodate your comfort.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Popular Routes */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Popular Chauffeur Routes</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { from: "Dammam", to: "Bahrain" },
                                { from: "Jeddah", to: "Makkah" },
                                { from: "Makkah", to: "Madinah" },
                                { from: "Dammam", to: "Riyadh" },
                                { from: "Khobar", to: "Bahrain" },
                                { from: "Airport", to: "City" }
                            ].map((route, index) => (
                                <div key={index} className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-md transition-shadow">
                                    <div className="flex items-center gap-3 mb-4">
                                        <MapPin className="h-5 w-5 text-vermilion" />
                                        <div className="font-bold text-zinc-900">{route.from} → {route.to}</div>
                                    </div>
                                    <Link href="/book/" className="text-vermilion font-bold text-sm hover:underline">Get Quote →</Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <UserCheck className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Professional Chauffeur</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Experience the comfort and convenience of being driven by a professional. Available 24/7.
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

            {/* FAQs */}
            <div className="py-24 sm:py-32 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="text-3xl font-bold leading-10 tracking-tight text-zinc-900 mb-10 text-center">Frequently Asked Questions</h2>
                        <Accordion items={faqs} />
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

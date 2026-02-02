import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Plane, Clock, Shield, Star, CheckCircle, MapPin, Phone } from "lucide-react";

export const metadata = {
    title: "Dammam Airport Taxi Service | King Fahd International Airport Transfer",
    description: "Reliable taxi service to/from King Fahd International Airport (DMM). 24/7 availability, flight tracking, professional drivers. Book your Dammam airport transfer now."
};

const features = [
    "Flight Tracking Service",
    "Meet & Greet at Arrivals",
    "60 Minutes Free Waiting",
    "Professional Drivers",
    "Fixed Pricing",
    "24/7 Availability",
    "All Vehicle Types",
    "Child Seats Available"
];

const destinations = [
    { name: "Dammam City Center", time: "25-30 mins" },
    { name: "Al Khobar", time: "35-40 mins" },
    { name: "Al Qatif", time: "20-25 mins" },
    { name: "Dhahran", time: "30-35 mins" },
    { name: "Jubail", time: "60-70 mins" },
    { name: "Bahrain (via Causeway)", time: "90-100 mins" },
];

const faqs = [
    {
        question: "How much does a taxi from Dammam Airport cost?",
        answer: "Fares vary by destination. Dammam City Center starts from SR 80, Al Khobar from SR 120, and Jubail from SR 200. Contact us for exact pricing."
    },
    {
        question: "Do you track my flight arrival time?",
        answer: "Yes! We automatically track your flight status and adjust pickup time if there are delays. No extra charges for flight delays."
    },
    {
        question: "How long do you wait at the airport?",
        answer: "We provide 60 minutes free waiting time from actual landing time for international flights and 30 minutes for domestic flights."
    },
    {
        question: "Where will the driver meet me?",
        answer: "Your driver will be waiting at the arrivals hall with a name board displaying your name. You'll receive driver contact details 30 minutes before pickup."
    },
    {
        question: "Can I book a taxi for departure to the airport?",
        answer: "Absolutely! We provide both arrival and departure transfers. We recommend booking 3 hours before international flights and 2 hours before domestic flights."
    },
    {
        question: "Are child seats available?",
        answer: "Yes, we provide complimentary child seats upon request. Please mention this requirement when booking."
    }
];

export default function DammamAirportTaxiPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Dammam Airport Taxi" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    King Fahd International Airport
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Dammam Airport Taxi Service
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional airport transfer service to and from King Fahd International Airport (DMM). Available 24/7 with flight tracking and meet & greet service.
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
                                        <Shield className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Fixed Rates</div>
                                            <div className="text-sm text-zinc-600">No Surprises</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Airport Transfer
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        WhatsApp Booking
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
                                    alt="Dammam Airport"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Why Choose Our Airport Service?</h2>
                            <p className="text-lg text-zinc-600">Hassle-free airport transfers with premium features</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-zinc-50 p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* How It Works */}
                <div className="bg-zinc-50 py-24 border-y border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">How It Works</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Book Online</h3>
                                <p className="text-zinc-600 text-sm">Reserve your airport transfer via our website or WhatsApp</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Flight Tracking</h3>
                                <p className="text-zinc-600 text-sm">We monitor your flight status automatically</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Meet & Greet</h3>
                                <p className="text-zinc-600 text-sm">Driver meets you at arrivals with name board</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
                                <h3 className="font-bold text-lg text-zinc-900 mb-2">Comfortable Ride</h3>
                                <p className="text-zinc-600 text-sm">Relax and enjoy your journey to destination</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Popular Destinations */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Popular Destinations from DMM Airport</h2>
                            <p className="text-lg text-zinc-600">Contact us for custom quotes to major cities</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {destinations.map((dest, index) => (
                                <div key={index} className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="h-6 w-6 text-vermilion mt-1 flex-shrink-0" />
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-zinc-900 mb-2">{dest.name}</h3>
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm text-zinc-600">Journey Time:</span>
                                                <span className="text-sm font-semibold text-zinc-900">{dest.time}</span>
                                            </div>
                                            <Link href="/book/" className="text-vermilion font-bold text-sm hover:underline mt-2 inline-block">
                                                Get Quote →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-zinc-500 text-sm mt-8">*Contact us for exact pricing based on your requirements.</p>
                    </div>
                </div>

                {/* Airport Info */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-6">About King Fahd International Airport</h2>
                                <div className="space-y-4 text-zinc-600">
                                    <p>King Fahd International Airport (DMM) is the largest airport in Saudi Arabia and serves the Eastern Province, including Dammam, Al Khobar, and Dhahran.</p>
                                    <p>Located approximately 20 km northwest of Dammam city center, the airport handles both domestic and international flights.</p>
                                    <div className="bg-white p-6 rounded-xl border border-zinc-200 mt-6">
                                        <h3 className="font-bold text-zinc-900 mb-4">Airport Code: DMM</h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span>Distance to Dammam:</span>
                                                <span className="font-semibold">20 km</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Distance to Al Khobar:</span>
                                                <span className="font-semibold">50 km</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Terminals:</span>
                                                <span className="font-semibold">5 Terminals</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-zinc-900 mb-6">Pickup Instructions</h2>
                                <div className="bg-white p-6 rounded-xl border border-zinc-200 space-y-4">
                                    <div>
                                        <h4 className="font-bold text-zinc-900 mb-2">For Arrivals:</h4>
                                        <p className="text-zinc-600 text-sm">Your driver will be waiting at the arrivals hall with a name board. Look for the Noorha Transport sign.</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900 mb-2">For Departures:</h4>
                                        <p className="text-zinc-600 text-sm">Driver will pick you up from your location and drop you at your airline's terminal. We recommend arriving 3 hours before international flights.</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900 mb-2">Contact Driver:</h4>
                                        <p className="text-zinc-600 text-sm">You'll receive driver details 30 minutes before pickup via WhatsApp/SMS.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <Plane className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Dammam Airport Transfer</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Stress-free airport transportation with professional service. Available 24/7.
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

            {/* SEO Content - Benefits */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service for Dammam Airport</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Experience hassle-free airport transfers with Noorha Transport: Professional drivers, flight tracking, and reliable service 24/7!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                            <p className="text-zinc-600">
                                Book your airport transfer online in advance. Pre-book your Dammam airport taxi and enjoy meet & greet service at arrivals. No waiting in taxi queues - your driver will be ready when you land.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                            <p className="text-zinc-600">
                                Fixed pricing with no hidden charges. Know your fare upfront before booking. Our online taxi service offers competitive rates for King Fahd International Airport transfers with transparent pricing.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                            <p className="text-zinc-600">
                                Professional drivers with airport experience. We track your flight status automatically and adjust pickup time for delays. All vehicles are regularly maintained and sanitized for your safety.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* How to Book */}
            <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi for Dammam Airport</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Simple 3-step booking process for airport transfers
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                            <p className="text-zinc-600">
                                Get in touch via WhatsApp or our booking form. Provide your flight details, pickup/drop-off location, and number of passengers with luggage.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                            <p className="text-zinc-600">
                                Choose from sedan, SUV, or van based on your group size. All vehicles offer comfortable airport transfers with ample luggage space and child seats available.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                            <p className="text-zinc-600">
                                Confirm your booking and receive driver details 30 minutes before pickup. For arrivals, your driver will meet you at the arrivals hall with a name board.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Travel Tips */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Airport Taxi Experience</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Insider tips for stress-free airport transfers at King Fahd International Airport
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Share Flight Details</h3>
                                <p className="text-zinc-600">
                                    Provide your flight number and arrival time when booking. We automatically track your flight status and adjust pickup time if there are delays - no extra charges for flight delays.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">2</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Stay Connected</h3>
                                <p className="text-zinc-600">
                                    Keep your phone charged and accessible. You'll receive driver contact details via WhatsApp/SMS 30 minutes before pickup. Save the driver's number for easy communication.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Know Your Terminal</h3>
                                <p className="text-zinc-600">
                                    King Fahd International Airport has 5 terminals. Confirm which terminal your flight uses. For departures, we recommend arriving 3 hours before international flights and 2 hours before domestic.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Luggage Information</h3>
                                <p className="text-zinc-600">
                                    Inform us about your luggage quantity when booking. If you have extra or oversized luggage, we can arrange a larger vehicle. Child seats are available upon request at no extra cost.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQs */}
            <div className="py-24 sm:py-32 bg-zinc-50 border-t border-zinc-200">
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

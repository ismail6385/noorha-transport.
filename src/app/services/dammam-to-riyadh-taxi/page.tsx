import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Car, Clock, Shield, CheckCircle, MapPin, Phone, Coffee } from "lucide-react";

export const metadata = {
    title: "Dammam to Riyadh Taxi Service | Intercity Transfer | Noorha Transport",
    description: "Reliable taxi service from Dammam to Riyadh. Professional drivers, comfortable vehicles, rest stops. Book your Dammam-Riyadh intercity transfer now."
};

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

const journey = [
    { point: "Pickup from Dammam", desc: "From your location", icon: MapPin },
    { point: "Highway to Riyadh", desc: "~400 km smooth drive", icon: Car },
    { point: "Rest Stop (Optional)", desc: "Coffee/prayer break", icon: Coffee },
    { point: "Arrive in Riyadh", desc: "Drop at your destination", icon: MapPin }
];

const faqs = [
    {
        question: "How much does a taxi from Dammam to Riyadh cost?",
        answer: "Fares start from SR 600 for a sedan and SR 900 for an SUV. Final price depends on vehicle type and pickup/drop-off locations. Contact us for exact pricing."
    },
    {
        question: "How long does the journey take?",
        answer: "The journey typically takes 4-5 hours depending on traffic and rest stops. We recommend planning for 5 hours to account for breaks."
    },
    {
        question: "Do you make rest stops during the journey?",
        answer: "Yes! We make rest stops as needed for prayer, refreshments, or restroom breaks. Popular stops include highway rest areas with facilities."
    },
    {
        question: "Can I book a return trip from Riyadh to Dammam?",
        answer: "Absolutely! We offer round-trip services. You can book both ways together or schedule the return separately."
    },
    {
        question: "What time should I start my journey?",
        answer: "We recommend early morning (6-8 AM) or late afternoon (4-6 PM) departures to avoid midday heat and traffic. However, we're available 24/7."
    },
    {
        question: "Is the fare per person or per vehicle?",
        answer: "The fare is per vehicle, not per person. You can share the cost with fellow passengers traveling together."
    }
];

export default function DammamToRiyadhPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Dammam to Riyadh Taxi" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Intercity Service
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Dammam to Riyadh Taxi Service
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional intercity taxi service from Dammam to Riyadh. Experienced drivers familiar with the highway route. Comfortable journey with rest stops as needed.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">4-5 Hours</div>
                                            <div className="text-sm text-zinc-600">Journey Time</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Car className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">~400 KM</div>
                                            <div className="text-sm text-zinc-600">Distance</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Dammam-Riyadh Taxi
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get Quote on WhatsApp
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
                                    alt="Dammam to Riyadh"
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Journey Steps */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Your Journey from Dammam to Riyadh</h2>
                            <p className="text-lg text-zinc-600">Comfortable intercity travel experience</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {journey.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <div key={index} className="text-center">
                                        <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                            {index + 1}
                                        </div>
                                        <Icon className="h-8 w-8 text-vermilion mx-auto mb-3" />
                                        <h3 className="font-bold text-lg text-zinc-900 mb-2">{step.point}</h3>
                                        <p className="text-zinc-600 text-sm">{step.desc}</p>
                                    </div>
                                );
                            })}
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

                {/* Route Info */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <h2 className="text-2xl font-bold text-zinc-900 mb-6">Route Information</h2>
                                <div className="space-y-4">
                                    <div className="flex justify-between pb-3 border-b border-zinc-200">
                                        <span className="text-zinc-600">Distance:</span>
                                        <span className="font-bold text-zinc-900">~400 km</span>
                                    </div>
                                    <div className="flex justify-between pb-3 border-b border-zinc-200">
                                        <span className="text-zinc-600">Duration:</span>
                                        <span className="font-bold text-zinc-900">4-5 hours</span>
                                    </div>
                                    <div className="flex justify-between pb-3 border-b border-zinc-200">
                                        <span className="text-zinc-600">Highway:</span>
                                        <span className="font-bold text-zinc-900">Dammam-Riyadh Highway</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-zinc-600">Rest Stops:</span>
                                        <span className="font-bold text-zinc-900">Available</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <h2 className="text-2xl font-bold text-zinc-900 mb-6">What's Included</h2>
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
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <Car className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Dammam to Riyadh Taxi</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Comfortable intercity travel with professional drivers. Available 24/7.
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
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service from Dammam to Riyadh</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Experience the Noorha Transport advantage for intercity travel: Professional drivers, comfortable vehicles, and competitive rates for long-distance journeys!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                            <p className="text-zinc-600">
                                Book your intercity ride online from anywhere. Pre-book your Dammam to Riyadh taxi and avoid the hassle of finding transport at the last minute. Enjoy door-to-door service with pickup from your exact location.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                            <p className="text-zinc-600">
                                Get transparent pricing upfront for the 400km journey. Our online taxi service offers competitive rates for intercity travel, with the fare per vehicle (not per person), making it economical for groups.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                            <p className="text-zinc-600">
                                Our drivers are experienced in long-distance highway driving. All vehicles undergo regular maintenance checks, ensuring a safe and comfortable 4-5 hour journey on the Dammam-Riyadh highway.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* How to Book */}
            <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi from Dammam to Riyadh</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Simple 3-step booking process for your intercity journey
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                            <p className="text-zinc-600">
                                Get in touch via WhatsApp or our booking form. Provide your pickup location in Dammam and drop-off address in Riyadh, along with your preferred travel date and time.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                            <p className="text-zinc-600">
                                Choose from sedan, SUV, or van based on your group size and luggage. All vehicles are air-conditioned and comfortable for the long journey.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                            <p className="text-zinc-600">
                                Confirm your booking and receive driver details. Your driver will arrive at the scheduled time for a comfortable journey to Riyadh.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Travel Tips */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Taxi Ride from Dammam to Riyadh</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Insider tips for a comfortable intercity journey
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Be Prepared</h3>
                                <p className="text-zinc-600">
                                    Pack light snacks and water for the journey. Bring your ID and any necessary documents. Consider booking early morning (6-8 AM) to avoid midday heat and arrive in Riyadh by lunchtime.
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
                                    Ensure your phone is fully charged for the 4-5 hour journey. Mobile coverage is excellent on the highway, so you can stay connected throughout the trip.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Plan Rest Stops</h3>
                                <p className="text-zinc-600">
                                    Discuss rest stop preferences with your driver. Popular stops include highway rest areas with facilities for prayer, refreshments, and restrooms. Most journeys include 1-2 comfort breaks.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Communicate Clearly</h3>
                                <p className="text-zinc-600">
                                    Confirm your exact pickup and drop-off addresses in advance. Share your contact number and flight/meeting details if you're on a tight schedule.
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

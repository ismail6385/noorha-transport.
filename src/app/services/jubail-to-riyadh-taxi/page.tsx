import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Car, Clock, Shield, CheckCircle, MapPin, Phone, Coffee } from "lucide-react";

export const metadata = {
    title: "Jubail to Riyadh Taxi Service | Intercity Transfer | Noorha Transport",
    description: "Reliable taxi service from Jubail to Riyadh. Professional drivers, comfortable vehicles, rest stops. Book your Jubail-Riyadh intercity transfer now."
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
    { point: "Pickup from Jubail", desc: "From your location", icon: MapPin },
    { point: "Highway to Riyadh", desc: "~350 km smooth drive", icon: Car },
    { point: "Rest Stop (Optional)", desc: "Coffee/prayer break", icon: Coffee },
    { point: "Arrive in Riyadh", desc: "Drop at your destination", icon: MapPin }
];

const faqs = [
    {
        question: "How much is the taxi fare from Jubail to Riyadh?",
        answer: "Fares typically range from SR 500 to SR 650 depending on the vehicle type (Sedan, SUV, or GMC) and your exact location in Jubail."
    },
    {
        question: "How long does the trip take?",
        answer: "The journey usually takes 3.5 to 4 hours, covering approximately 350 km. We can stop for breaks as requested."
    },
    {
        question: "Are there rest stops along the way?",
        answer: "Yes, there are several well-equipped rest stops on the Jubail-Riyadh highway with mosques, washrooms, and coffee shops."
    },
    {
        question: "Do you offer door-to-door service?",
        answer: "Yes, we pick you up from any location in Jubail (including camps and industrial areas) and drop you off at your specified address in Riyadh."
    },
    {
        question: "Is it a private taxi or shared?",
        answer: "Our standard service is a private taxi for you and your group. You get the whole vehicle to yourself for maximum comfort and privacy."
    },
    {
        question: "Can I book a return trip?",
        answer: "Yes, you can book a one-way or round trip. We can also arrange a return pick-up for a later date."
    }
];

export default function JubailToRiyadhPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Jubail to Riyadh Taxi" }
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
                                    Jubail to Riyadh Taxi Service
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional intercity taxi service from Jubail to Riyadh. Experienced drivers familiar with the highway route. Comfortable journey with rest stops as needed.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">3.5-4.5 Hours</div>
                                            <div className="text-sm text-zinc-600">Journey Time</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Car className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">~350 KM</div>
                                            <div className="text-sm text-zinc-600">Distance</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Jubail-Riyadh Taxi
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Get Quote on WhatsApp
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
                                    alt="Jubail to Riyadh"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Your Journey from Jubail to Riyadh</h2>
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

                {/* SEO Content - Benefits */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service from Jubail to Riyadh</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Experience the Noorha Transport advantage for intercity travel: Professional drivers, comfortable vehicles, and competitive rates!
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                                <p className="text-zinc-600">
                                    Book your intercity ride online. No need to visit a taxi stand or wait in heat. We pick you up from your doorstep in Jubail and drop you exactly where you need to be in Riyadh.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                                <p className="text-zinc-600">
                                    Get transparent fixed pricing for the 350km journey. Our rates are competitive and often more economical than flights when you consider airport transfers and waiting times.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                                <p className="text-zinc-600">
                                    Long highway drives require focus. Our professional drivers are well-rested and experienced on the Jubail-Riyadh route, ensuring a safe 4-hour journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How to Book */}
                <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi from Jubail to Riyadh</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Simple 3-step booking process for your intercity journey
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                                <p className="text-zinc-600">
                                    Send us a WhatsApp message or use our booking form. Let us know your pickup location in Jubail, drop-off in Riyadh, and preferred travel time.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                                <p className="text-zinc-600">
                                    Choose a sedan for 1-2 passengers or a larger SUV/GMC for more legroom and luggage space. All vehicles are maintained for long-distance comfort.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                                <p className="text-zinc-600">
                                    Confirm your booking details. We'll send you the driver's info and estimated arrival time. Sit back and enjoy the ride.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Travel Tips */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Taxi Ride from Jubail to Riyadh</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Make your 350km journey comfortable with these tips
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Book in Advance</h3>
                                    <p className="text-zinc-600">
                                        For long-distance trips, booking 12-24 hours in advance ensures we can assign the best vehicle and driver for your specific schedule.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">2</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Rest Breaks</h3>
                                    <p className="text-zinc-600">
                                        The journey is about 3.5-4 hours. Feel free to ask the driver to stop at one of the SASCO or other rest stations for prayer, coffee, or a stretch.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Travel Light/Smart</h3>
                                    <p className="text-zinc-600">
                                        Keep essentials like water, charger, and a neck pillow in the cabin with you. The trunk has plenty of space for your main luggage.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Traffic Timing</h3>
                                    <p className="text-zinc-600">
                                        Riyadh traffic can be heavy. Arriving in Riyadh during off-peak hours (mid-day or late night) can save you 30-45 minutes of city driving.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <Car className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Jubail to Riyadh Taxi</h2>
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
        </main >
    );
}

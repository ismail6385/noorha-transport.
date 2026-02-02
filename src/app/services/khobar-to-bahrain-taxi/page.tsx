import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import { ArrowRight, Check, Car, Phone, Mail, MapPin, Star, Users, Briefcase, Clock } from "lucide-react";

export const metadata = {
    title: "Al Khobar to Bahrain Taxi Service | Fast & Reliable",
    description: "Book Taxi from Al Khobar to Bahrain. Door-to-door service from your hotel or home to Manama, Juffair, or Bahrain Airport. Best rates 2026.",
    keywords: "Khobar to Bahrain taxi, Khobar to Bahrain Causeway, Bahrain taxi fare, Khobar to Manama taxi"
};

const faqs = [
    {
        question: "How much is taxi from Khobar to Bahrain?",
        answer: "Fares typically start from SR 200 for a standard sedan, depending on your drop-off location in Bahrain."
    },
    {
        question: "How long does the trip take?",
        answer: "The drive usually takes 45 minutes to 1 hour, depending on traffic at the King Fahd Causeway."
    },
    {
        question: "Do you pick up from Khobar hotels?",
        answer: "Yes, we pick up from all hotels in Al Khobar, including Kempinski, Mövenpick, and InterContinental."
    },
    {
        question: "Can I book for a shopping trip?",
        answer: "Yes, many of our clients book us for day trips to City Centre Bahrain or The Avenues."
    },
    {
        question: "Is waiting time charged?",
        answer: "We offer packages with waiting time included. Please discuss your itinerary with us for a custom quote."
    }
];

export default function KhobarToBahrainTaxi() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <div className="relative isolate pt-24 pb-12 bg-white min-h-[75vh] flex items-center border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1577083288073-40892c0860a4?q=80&w=2070&auto=format&fit=crop"
                        alt="Khobar to Bahrain Taxi"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 pt-20">
                    <div className="mb-8">
                        <Breadcrumbs items={[
                            { label: "Services", href: "/services" },
                            { label: "Khobar to Bahrain" }
                        ]} />
                    </div>

                    <div className="text-center">
                        <div className="flex justify-center items-center gap-4 text-zinc-500 text-sm font-semibold tracking-wider uppercase mb-4">
                            <span>Al Khobar</span>
                            <ArrowRight className="h-4 w-4 text-vermilion" />
                            <span>Bahrain</span>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl mb-6">
                            Fast & Reliable Taxi from <span className="text-vermilion">Al Khobar to Bahrain</span>
                        </h1>
                        <p className="mt-4 text-xl text-zinc-600 max-w-2xl mx-auto">
                            The quickest way to cross the Causeway. Daily trips for business, shopping, and airport transfers.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all">
                                Book Now
                            </Link>
                            <Link href="#fleet" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200">
                                View Fares
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Details */}
            <div className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Your Daily Connection to Bahrain</h2>
                        <h3 className="text-xl text-vermilion mt-2 font-medium">Door-to-Door Service</h3>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Living in Khobar but need to visit Bahrain? Save time and avoid parking hassle. We pick you up from your doorstep.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Quick Crossing", desc: "We know the best times to travel to avoid traffic." },
                            { title: "Hotel Pickups", desc: "We serve all major hotels and residential compounds." },
                            { title: "Bahrain Airport", desc: "Reliable transfer to Bahrain International Airport." },
                            { title: "Shopping Packages", desc: "Day trips with waiting service available." },
                            { title: "Student Transport", desc: "Safe options for university students." },
                            { title: "Flexible Timing", desc: "Book whenever you need, early morning or late night." }
                        ].map((feature, i) => (
                            <div key={i} className="bg-zinc-50 p-6 rounded-xl border border-zinc-100">
                                <h4 className="font-bold text-lg mb-2 text-zinc-900">{feature.title}</h4>
                                <p className="text-zinc-600 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Missions & Goals */}
            <div className="bg-zinc-50 py-24 text-zinc-900 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Why Our Clients Love Us</h2>
                            <h3 className="text-xl font-medium text-vermilion mb-4">Local Expertise</h3>
                            <p className="text-zinc-600 mb-6">
                                Being based in the Eastern Province, we know Al Khobar inside out. From Corniche to Azizia, we reach you quickly.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Knowledge of all Khobar districts",
                                    "Avoid Causeway peak hours advice",
                                    "Helpful with border documents",
                                    "Comfortable, smoke-free cars"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Check className="h-5 w-5 text-vermilion" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            <h3 className="text-2xl font-bold">Trip Duration Estimates</h3>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm">
                                    <Clock className="h-6 w-6 text-vermilion mx-auto mb-2" />
                                    <h4 className="font-bold">To Manama: 45 min</h4>
                                </div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm">
                                    <Clock className="h-6 w-6 text-vermilion mx-auto mb-2" />
                                    <h4 className="font-bold">To Airport: 55 min</h4>
                                </div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm">
                                    <Clock className="h-6 w-6 text-vermilion mx-auto mb-2" />
                                    <h4 className="font-bold">To Amwaj: 60 min</h4>
                                </div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm">
                                    <Clock className="h-6 w-6 text-vermilion mx-auto mb-2" />
                                    <h4 className="font-bold">To Riffa: 50 min</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fleet & Pricing */}
            <div id="fleet" className="py-24 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl mb-12 text-center">Khobar to Bahrain Taxi Fares</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Sedan Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 bg-zinc-900">
                                <h3 className="text-xl font-bold text-white">Standard Sedan</h3>
                                <p className="text-sm text-zinc-400">Camry / Sonata - Everyday Value</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-vermilion">SR 200</span>
                                </div>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4" /> 3 Passengers
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4" /> 2 Bags
                                    </div>
                                </div>
                                <Link href="/book" className="block w-full py-3 bg-vermilion text-white text-center font-bold rounded-lg hover:bg-[#e64500]">Book Now</Link>
                            </div>
                        </div>

                        {/* SUV Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 bg-vermilion">
                                <h3 className="text-xl font-bold text-white">Premium SUV</h3>
                                <p className="text-sm text-white/80">GMC / Tahoe - VIP Travel</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-zinc-900">SR 400</span>
                                </div>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4" /> 7 Passengers
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4" /> 5 Bags
                                    </div>
                                </div>
                                <Link href="/book" className="block w-full py-3 bg-zinc-900 text-white text-center font-bold rounded-lg hover:bg-black">Book Now</Link>
                            </div>
                        </div>

                        {/* Family Van */}
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 bg-zinc-900">
                                <h3 className="text-xl font-bold text-white">Family Van</h3>
                                <p className="text-sm text-zinc-400">H1 / Hiace - Moving Groups</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-vermilion">SR 350</span>
                                </div>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4" /> 10 Passengers
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4" /> 8 Bags
                                    </div>
                                </div>
                                <Link href="/book" className="block w-full py-3 bg-vermilion text-white text-center font-bold rounded-lg hover:bg-[#e64500]">Book Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SEO Content - Benefits */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service from Khobar to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Experience the Noorha Transport advantage: Rely on our skilled drivers, luxurious vehicles, and affordable rates for consistently enjoyable trips!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                            <p className="text-zinc-600">
                                Book your ride with a few taps on your phone, from the comfort of your hotel or even before you land. No scrambling for cabs or waiting for them. Pre-book your Khobar to Bahrain taxi and travel stress-free.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                            <p className="text-zinc-600">
                                Online booking lets you see the fare upfront, so you know exactly what you're paying before you even step into the car. Moreover, our taxi service offers competitive rates, making it a cost-effective option for cross-border travel.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                            <p className="text-zinc-600">
                                Our taxi service has highly qualified and experienced drivers, ensuring you get a licensed and professional driver behind the wheel. All vehicles are regularly maintained and sanitized for your safety.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* How to Book */}
            <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi from Khobar to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Simple 3-step booking process for your convenience
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                            <p className="text-zinc-600">
                                Get in touch via WhatsApp or our booking form. Communicate your pick-up location in Al Khobar and your drop-off point in Bahrain.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                            <p className="text-zinc-600">
                                Choose the car type that best suits your needs and budget. Select from sedan, SUV, or van options with additional features like extra luggage space.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                            <p className="text-zinc-600">
                                Confirm and schedule your ride. Receive driver details 30 minutes before pickup. Sit back, relax, and wait for your driver to arrive.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Travel Tips */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Taxi Ride from Khobar to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Insider tips for a stress-free cross-border journey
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
                                    Have your passport and any other necessary travel documents handy for border crossings. Ensure all documents are valid to ensure a smooth border crossing at King Fahd Causeway.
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
                                    Ensure your phone is charged, and consider purchasing a local SIM card or switching on your data roaming for uninterrupted service after the border crossing.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-shrink-0">
                                <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-zinc-900 mb-2">Carry Local Currency</h3>
                                <p className="text-zinc-600">
                                    Having some Saudi Riyals and Bahraini Dinars on hand can be useful for tolls, tips, or small purchases. The causeway toll is SR 25 per crossing.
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
                                    Always double-check your pickup location and time with the driver a few hours before pickup to avoid any confusion. Our drivers speak English and Arabic for easy communication.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="bg-white py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl text-center mb-12">Customer Feedback</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Ali Redha", msg: "Quickest ride ever. Driver knew a shortcut in Bahrain." },
                            { name: "Mariam", msg: "Booked round trip for City Centre. Very convenient." },
                            { name: "Kevin", msg: "Professional service. Car was cool and clean." }
                        ].map((review, i) => (
                            <div key={i} className="bg-zinc-50 p-6 rounded-xl shadow-sm border border-zinc-100">
                                <div className="flex gap-1 text-vermilion mb-4">
                                    <Star className="h-5 w-5 fill-current" />
                                    <Star className="h-5 w-5 fill-current" />
                                    <Star className="h-5 w-5 fill-current" />
                                    <Star className="h-5 w-5 fill-current" />
                                    <Star className="h-5 w-5 fill-current" />
                                </div>
                                <p className="text-zinc-600 mb-4">"{review.msg}"</p>
                                <h3 className="font-bold text-lg">{review.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQs */}
            <div className="py-24 sm:py-32 bg-zinc-50">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="text-3xl font-bold leading-10 tracking-tight text-zinc-900 mb-10 text-center">Frequently Asked Questions</h2>
                        <Accordion items={faqs} />
                    </div>
                </div>
            </div>

            {/* Quick Contacts */}
            <div className="bg-white py-12 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-zinc-900 mb-6">Contact Detail & Quick Links</h2>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-zinc-600">
                        <div className="flex items-center gap-2">
                            <Phone className="h-5 w-5 text-vermilion" />
                            <span>+966 56 247 1583</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail className="h-5 w-5 text-vermilion" />
                            <span>booking@noorhatransport.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-vermilion" />
                            <span>2326 Al Awamiya Street, Al Qatif</span>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

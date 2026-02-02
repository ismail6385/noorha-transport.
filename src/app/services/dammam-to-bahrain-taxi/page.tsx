import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import { ArrowRight, Check, Car, Phone, Mail, MapPin, Star, Users, Briefcase } from "lucide-react";

export const metadata = {
    title: "Dammam to Bahrain Taxi Service | Lowest Fares 2026",
    description: "Book Premium Taxi from Dammam to Bahrain. Causeway experts, VIP Cars, Shopping Trips. 24/7 Pickup from Dammam Airport (DMM) to Manama.",
    keywords: "Dammam to Bahrain taxi, Dammam to Bahrain causeway taxi, Bahrain taxi fare, Dammam airport to Bahrain, VIP taxi Dammam"
};

const faqs = [
    {
        question: "How much is taxi from Dammam to Bahrain?",
        answer: "Fares start from SR 250 for a one-way trip in a standard sedan. VIP options are available."
    },
    {
        question: "Do I need a visa for Bahrain?",
        answer: "Most nationalities can get a visa on arrival at the Causeway. Please check your specific visa requirements beforehand."
    },
    {
        question: "Can I book a return trip?",
        answer: "Yes, we offer round trips with waiting options for meetings or shopping in Bahrain."
    },
    {
        question: "Do you pick up from Dammam Airport?",
        answer: "Yes, we provide Meet & Greet services at King Fahd International Airport (DMM)."
    },
    {
        question: "Is the Causeway toll included?",
        answer: "The toll fee (SR 25) is usually paid by the passenger unless specified otherwise in a VIP package."
    }
];

export default function DammamToBahrainTaxi() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <div className="relative isolate pt-24 pb-12 bg-white min-h-[75vh] flex items-center border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1548600916-dc8492f6d557?q=80&w=2070&auto=format&fit=crop"
                        alt="Dammam to Bahrain Taxi"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 pt-20">
                    <div className="mb-8">
                        <Breadcrumbs items={[
                            { label: "Services", href: "/services" },
                            { label: "Dammam to Bahrain" }
                        ]} />
                    </div>

                    <div className="text-center">
                        <div className="flex justify-center items-center gap-4 text-zinc-500 text-sm font-semibold tracking-wider uppercase mb-4">
                            <span>Dammam</span>
                            <ArrowRight className="h-4 w-4 text-vermilion" />
                            <span>Bahrain</span>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl mb-6">
                            Premium Taxi from <span className="text-vermilion">Dammam to Bahrain</span>
                        </h1>
                        <p className="mt-4 text-xl text-zinc-600 max-w-2xl mx-auto">
                            Cross the King Fahd Causeway in comfort. Experienced drivers familiar with border procedures.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all">
                                Book Now
                            </Link>
                            <Link href="#fleet" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200">
                                Check Fares
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Details */}
            <div className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Hassle-Free Cross Border Travel</h2>
                        <h3 className="text-xl text-vermilion mt-2 font-medium">Causeway Experts</h3>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            We specialize in trips between Saudi Arabia and Bahrain. Whether for business meetings, weekend getaways, or airport transfers.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Border Expertise", desc: "Drivers know the quickest lanes and paperwork." },
                            { title: "Business Class", desc: "Luxury sedans for corporate travelers." },
                            { title: "Shopping Trips", desc: "Spacious trunks for your Bahrain City Centre haul." },
                            { title: "Airport Transfer", desc: "Dammam Airport (DMM) to Bahrain Airport (BAH)." },
                            { title: "Family SUVs", desc: "Comfortable GMCs for the whole family." },
                            { title: "24/7 Service", desc: "Late night flights? We are available." }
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
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Why Choose Us?</h2>
                            <h3 className="text-xl font-medium text-vermilion mb-4">Reliability on the Causeway</h3>
                            <p className="text-zinc-600 mb-6">
                                The causeway can get busy. You need a driver who is patient, experienced, and has a comfortable car. We provide exactly that.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Punctual Pickups",
                                    "Clean & Sanitized Cars",
                                    "Causeway Insurance Included",
                                    "English Speaking Drivers"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Check className="h-5 w-5 text-vermilion" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid grid-cols-1 gap-6">
                            <h3 className="text-2xl font-bold">Popular Drop-offs</h3>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm"><h4 className="font-bold">Manama City Center</h4></div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm"><h4 className="font-bold">Bahrain Airport (BAH)</h4></div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm"><h4 className="font-bold">Juffair</h4></div>
                                <div className="bg-white border border-zinc-200 p-4 rounded-lg shadow-sm"><h4 className="font-bold">Seef District</h4></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fleet & Pricing */}
            <div id="fleet" className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl mb-12 text-center">Dammam to Bahrain Taxi Fares</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Sedan Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 bg-zinc-50 border-b border-zinc-100">
                                <h3 className="text-xl font-bold text-zinc-900">Business Sedan</h3>
                                <p className="text-sm text-zinc-600">Camry / Sonata - Quick Meetings</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-vermilion">SR 250</span>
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
                                <h3 className="text-xl font-bold text-white">VIP GMC / SUV</h3>
                                <p className="text-sm text-white/80">Maximum Comfort for Families</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-zinc-900">SR 450</span>
                                </div>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4" /> 7 Passengers
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4" /> 5-6 Bags
                                    </div>
                                </div>
                                <Link href="/book" className="block w-full py-3 bg-zinc-900 text-white text-center font-bold rounded-lg hover:bg-black">Book Now</Link>
                            </div>
                        </div>

                        {/* Family Van */}
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6 bg-zinc-50 border-b border-zinc-100">
                                <h3 className="text-xl font-bold text-zinc-900">Family Van</h3>
                                <p className="text-sm text-zinc-600">H1 / Staria - Group Shopping</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between border-b border-zinc-100 pb-2">
                                    <span className="text-zinc-500 font-medium text-xs uppercase">One Way</span>
                                    <span className="font-bold text-vermilion">SR 400</span>
                                </div>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4" /> 7 Passengers
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4" /> 6 Bags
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
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service from Dammam to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Experience the Noorha Transport advantage in Saudi Arabia: Rely on our skilled drivers, luxurious vehicles, and affordable rates for consistently enjoyable trips!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                            <p className="text-zinc-600">
                                Book your ride with a few taps on your phone, from the comfort of your hotel or even before you land. No scrambling for cabs or waiting for them. Pre-book your Dammam to Bahrain taxi and travel stress-free across the King Fahd Causeway.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                            <p className="text-zinc-600">
                                Online booking lets you see the fare upfront, so you know exactly what you're paying before you even step into the car. Our online taxi service in Saudi Arabia offers competitive rates for the Dammam to Bahrain route, making it cost-effective.
                            </p>
                        </div>

                        <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                            <p className="text-zinc-600">
                                Our online taxi service in Saudi Arabia has highly qualified and experienced drivers familiar with border procedures, ensuring you get a licensed and professional driver behind the wheel for your cross-border journey.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* How to Book */}
            <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi from Dammam to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Simple 3-step booking process for your cross-border journey
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                            <p className="text-zinc-600">
                                Get in touch with your preferred online taxi service via WhatsApp or booking form. Communicate your pick-up location in Dammam and your drop-off point in Bahrain.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                            <p className="text-zinc-600">
                                Choose the car type that best suits your needs and budget. All major online taxi services in Saudi Arabia allow you to select from sedan, SUV, or van with extra luggage space.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                            <p className="text-zinc-600">
                                After successfully selecting your location and ride details, confirm and schedule your ride. Sit back, relax, and wait for your driver to arrive at your doorstep.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Travel Tips */}
            <div className="py-24 bg-white border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Taxi Ride from Dammam to Bahrain</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            After you've booked a ride with an online taxi service in Saudi Arabia, here are 4 insider tips for a stress-free journey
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
                                    Have your passport and any other necessary travel documents handy for border crossings to ensure a smooth border crossing. Check visa requirements beforehand - most nationalities can get visa on arrival at the Causeway.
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
                                    Ensure your phone is charged, and consider purchasing a local SIM card or switching on your data roaming for uninterrupted service after the border crossing between Saudi Arabia and Bahrain.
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
                                    Having some Saudi Riyals (if traveling to Dammam) or Bahraini Dinars (if traveling to Bahrain) on hand can be useful. The causeway toll fee (SR 25) is usually paid by the passenger.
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
                                    Always double-check your pickup location and time with the driver a few hours before the pickup to avoid any confusion. If you're facing any language barriers, you can use translation apps to communicate clearly.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl text-center mb-12">Travelers Reviews</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Fahad Al-Dossari", msg: "Regular customer for weekend trips. Always on time." },
                            { name: "James Wilson", msg: "Smooth border crossing. Driver handled everything perfectly." },
                            { name: "Fatima", msg: "Great for ladies shopping trip. Safe and spacious van." }
                        ].map((review, i) => (
                            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-zinc-100">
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
            <div className="py-24 sm:py-32 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="text-3xl font-bold leading-10 tracking-tight text-zinc-900 mb-10 text-center">Common Questions</h2>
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

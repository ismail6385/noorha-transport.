import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Car, Clock, Shield, CheckCircle, MapPin, Phone, Globe } from "lucide-react";

export const metadata = {
    title: "Jubail to Bahrain Taxi Service | King Fahd Causeway Transfer | Noorha Transport",
    description: "Reliable taxi service from Jubail to Bahrain via King Fahd Causeway. Professional drivers, 24/7 availability, border assistance. Book your Jubail-Bahrain transfer now."
};

const features = [
    "Border Crossing Assistance",
    "24/7 Availability",
    "Professional Drivers",
    "All Vehicle Types",
    "Meet & Greet Service",
    "Flight Tracking",
    "Door-to-Door Service",
    "Experienced with Causeway"
];

const journey = [
    { point: "Pickup from Jubail", time: "As scheduled", icon: MapPin },
    { point: "Drive to King Fahd Causeway", time: "~45 mins", icon: Car },
    { point: "Saudi Border Crossing", time: "15-30 mins", icon: Globe },
    { point: "Bahrain Border Crossing", time: "15-30 mins", icon: Globe },
    { point: "Drop-off in Bahrain", time: "~30 mins", icon: MapPin }
];

const faqs = [
    {
        question: "How much is the taxi fare from Jubail to Bahrain?",
        answer: "Fares start from SR 450. The price depends on the vehicle type (sedan or SUV) and your exact drop-off location in Bahrain. Contact us for a precise quote."
    },
    {
        question: "How long is the journey from Jubail to Bahrain?",
        answer: "The trip typically takes 2 to 2.5 hours, depending on traffic at the King Fahd Causeway and your destination in Bahrain."
    },
    {
        question: "Do you pick up from Jubail Industrial City?",
        answer: "Yes, we provide pickups from all areas of Jubail, including Jubail Industrial City, Royal Commission area, and residential camps."
    },
    {
        question: "Is the causeway toll included in the price?",
        answer: "The toll fee (SR 25) is usually paid by the passenger. However, we can include it in a corporate package if requested."
    },
    {
        question: "Can I book a taxi for Aramco or SABIC employees?",
        answer: "Absolutely. We specialize in corporate transport and frequently serve employees from major companies in Jubail. We can provide official invoices."
    },
    {
        question: "Do you offer round trips?",
        answer: "Yes, you can book a round trip with waiting time in Bahrain or schedule a return pickup for a later time."
    }
];

export default function JubailToBahrainPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Jubail to Bahrain Taxi" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Cross-Border Service
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Jubail to Bahrain Taxi Service
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional taxi service from Jubail to Bahrain via King Fahd Causeway. Experienced drivers who handle border formalities smoothly. Available 24/7 for your convenience.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Clock className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">2-2.5 Hours</div>
                                            <div className="text-sm text-zinc-600">Total Journey</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Shield className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Border Experts</div>
                                            <div className="text-sm text-zinc-600">Smooth Crossing</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Book Jubail-Bahrain Taxi
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        WhatsApp Booking
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=2070&auto=format&fit=crop"
                                    alt="Jubail to Bahrain"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Your Journey from Jubail to Bahrain</h2>
                            <p className="text-lg text-zinc-600">Smooth and hassle-free border crossing experience</p>
                        </div>
                        <div className="max-w-3xl mx-auto">
                            {journey.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <div key={index} className="flex gap-6 mb-8 last:mb-0">
                                        <div className="flex flex-col items-center">
                                            <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                                {index + 1}
                                            </div>
                                            {index < journey.length - 1 && (
                                                <div className="w-0.5 h-full bg-zinc-200 mt-2"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 pb-8">
                                            <div className="flex items-start gap-3 mb-2">
                                                <Icon className="h-5 w-5 text-vermilion mt-1" />
                                                <div>
                                                    <h3 className="font-bold text-lg text-zinc-900">{step.point}</h3>
                                                    <p className="text-zinc-600">{step.time}</p>
                                                </div>
                                            </div>
                                        </div>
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Why Choose Our Service?</h2>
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
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">3 Benefits of Using Online Taxi Service from Jubail to Bahrain</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Experience the Noorha Transport advantage: Professional service from Jubail's industrial hub to Bahrain!
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">High Convenience</h3>
                                <p className="text-zinc-600">
                                    Book your ride online from your office or home in Jubail. No need to drive after a long shift. We provide door-to-door service from Jubail Industrial City directly to your hotel or meeting in Bahrain.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Reasonable Prices</h3>
                                <p className="text-zinc-600">
                                    Our online taxi service offers competitive fixed rates for the Jubail-Bahrain route. Avoid the uncertainty of meters and hidden fees. Great value for corporate and leisure travel.
                                </p>
                            </div>

                            <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-200">
                                <div className="bg-vermilion text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Top Safety</h3>
                                <p className="text-zinc-600">
                                    Our drivers are experienced with the highway from Jubail and the causeway procedures. We prioritize safety with well-maintained vehicles, perfect for the 2.5-hour journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* How to Book */}
                <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Book an Online Taxi from Jubail to Bahrain</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Simple 3-step booking process for your cross-border journey
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Contact Taxi Provider</h3>
                                <p className="text-zinc-600">
                                    Contact us via WhatsApp or our booking form. Specify your pickup coordinates in Jubail (especially for industrial areas/camps) and drop-off point in Bahrain.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Select Your Ride</h3>
                                <p className="text-zinc-600">
                                    Choose a comfortable sedan for solo business trips or a spacious SUV/Van for groups and luggage. All cars are air-conditioned for the highway drive.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Schedule Your Ride</h3>
                                <p className="text-zinc-600">
                                    Confirm your booking. We recommend booking at least 4 hours in advance for Jubail pickups to ensure prompt service.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Travel Tips */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">4 Tips for a Smooth Taxi Ride from Jubail to Bahrain</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Essential tips for the Jubail-Bahrain route
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Check Documents</h3>
                                    <p className="text-zinc-600">
                                        Ensure you have your Passport and Iqama (for residents). Check visa validity. This prevents delays at the causeway after the long drive from Jubail.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">2</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Departure Time</h3>
                                    <p className="text-zinc-600">
                                        The causeway can be busy on weekends (Thursday evening/Saturday). Plan your departure from Jubail accordingly to avoid peak waiting times.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Company Permissions</h3>
                                    <p className="text-zinc-600">
                                        If you need an exit/re-entry visa, ensure it is issued before you leave Jubail. Check your employer's travel policies if applicable.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Stay Connected</h3>
                                    <p className="text-zinc-600">
                                        Carry a power bank. The journey is around 2.5 hours. You might want to switch data roaming on for Bahrain or buy a SIM at the border.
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
                        <h2 className="text-3xl font-bold text-white mb-4">Book Your Jubail to Bahrain Taxi</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Professional cross-border taxi service with experienced drivers. Available 24/7.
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

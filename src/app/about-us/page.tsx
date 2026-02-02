import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats"; // Reusing Stats component if available, otherwise will inline
import { Check, Shield, Users, Clock, Car } from "lucide-react";
import Accordion from "@/components/Accordion";

export const metadata = {
    title: "About Noorha Transport | Leading Taxi Service in KSA",
    description: "Learn about Noorha Transport, your trusted partner for Umrah, business, and leisure travel in Saudi Arabia. Professional drivers and premium fleet.",
};

const stats = [
    { id: 1, name: 'Years in Business', value: '10+' },
    { id: 2, name: 'Bahrain Trips', value: '15k+' },
    { id: 3, name: 'Airport Transfers', value: '20k+' },
    { id: 4, name: 'Expert Drivers', value: '50+' },
];

const faqs = [
    {
        question: "Is Noorha Transport a licensed company?",
        answer: "Yes, Noorha Transport is a fully licensed and registered transportation company operating in the Kingdom of Saudi Arabia. We strictly adhere to all MOT regulations to ensure your safety and protection."
    },
    {
        question: "Do you specialize in corporate transport?",
        answer: "Absolutely. We are a trusted partner for many businesses in Dammam, Khobar, and Jubail, providing reliable employee shuttles, executive chauffeur services, and airport transfers for visiting clients."
    },
    {
        question: "Can I book a specific vehicle model?",
        answer: "We offer a diverse fleet ranging from standard economy sedans to luxury SUVs (like GMC Yukon and Chevrolet Tahoe) and vans. While we cannot guarantee a specific plate number, you can certainly request a specific vehicle category and we will do our best to accommodate your preferences."
    },
    {
        question: "What makes you different from ride-hailing apps?",
        answer: "Noorha Transport offers a premium, personalized service. Unlike apps with fluctuating prices and variable driver quality, we provide fixed transparent pricing, professional uniformed drivers, and guaranteed bookings. We are especially specialized in cross-border trips to Bahrain where apps often cannot go."
    },
    {
        question: "How experienced are your drivers for Bahrain trips?",
        answer: "Our drivers travel the King Fahd Causeway daily. They are experts in border procedures, required documentation (insurance, authorization), and the best times to travel to avoid heavy traffic."
    }
];

export default function AboutUs() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="relative isolate pt-32 pb-20 sm:pt-40 sm:pb-24 bg-white border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/80 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop"
                        alt="About Noorha Transport"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl mb-6">
                        The Eastern Province's <span className="text-vermilion">Premier Transport Service</span>
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-zinc-600 max-w-2xl mx-auto">
                        Your trusted partner for seamless travel between Dammam, Khobar, Jubail, and Bahrain. Specialized in cross-border trips and airport transfers.
                    </p>
                </div>
            </div>

            {/* Our Mission */}
            <div className="py-16 sm:py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Our Mission</h2>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Based in the heart of the Eastern Province, Noorha Transport specializes in connecting the major cities of Dammam, Al Khobar, and Jubail with neighboring regions. We are experts in cross-border travel to Bahrain, navigating the King Fahd Causeway daily to provide effortless trips for business and leisure.
                        </p>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Whether you need a reliable airport transfer from King Fahd International Airport, a comfortable ride to Riyadh, or a daily commute between Khobar and Bahrain, our fleet and professional drivers are at your service 24/7.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        {[
                            {
                                name: 'Bahrain Specialists',
                                description: 'Crossing the King Fahd Causeway can be complex. We handle the logistics, ensuring a smooth and efficient border crossing experience for you.',
                                icon: Car,
                            },
                            {
                                name: 'Airport Transfers',
                                description: 'Reliable pickups and drop-offs at King Fahd International Airport (Dammam). We track your flight to ensure we are there when you land.',
                                icon: Clock,
                            },
                            {
                                name: 'Intercity Comfort',
                                description: 'Travel between Dammam, Khobar, Jubail, and Riyadh in our premium fleet. Enjoy a relaxing journey with professional drivers who know the best routes.',
                                icon: Shield,
                            },
                        ].map((value) => (
                            <div key={value.name} className="flex flex-col bg-zinc-50 p-8 rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-bold leading-7 text-black">
                                    <value.icon className="h-6 w-6 flex-none text-vermilion" aria-hidden="true" />
                                    {value.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">{value.description}</p>
                                </dd>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white py-16 sm:py-24 border-y border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-y-16 gap-x-8 text-center lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-4">
                                <dt className="text-base leading-7 text-zinc-500">{stat.name}</dt>
                                <dd className="order-first text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQs Section */}
            <div className="py-16 sm:py-24 bg-zinc-50 border-b border-zinc-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Common Questions</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Learn more about our company and standards
                        </p>
                    </div>
                    <div className="mx-auto max-w-3xl">
                        <Accordion items={faqs} />
                    </div>
                </div>
            </div>

            {/* Team CTA */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Ready to ride with us?</h2>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Experience the Noorha difference today. Book your next trip online in minutes.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a
                                href="/book"
                                className="rounded-full bg-vermilion px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#e64500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion transition-all"
                            >
                                Book Now
                            </a>
                            <a href="/contact-us" className="text-sm font-semibold leading-6 text-black hover:text-vermilion transition-colors">
                                Contact Support <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

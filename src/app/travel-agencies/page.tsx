import { ArrowRight, Check, Clock, CreditCard, Globe, Shield, Star, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TravelAgencyContactForm from "@/components/TravelAgencyContactForm";
import Accordion from "@/components/Accordion";

export const metadata = {
    title: "Travel Agency Partner Program - Noorha Transport",
    description: "Partner with Noorha Transport to offer premium chauffeured services in Eastern Province Saudi Arabia. Cross-border Bahrain trips, Riyadh transfers, and corporate travel solutions.",
};

export default function TravelAgenciesPage() {
    return (
        <main className="bg-white">
            <Navbar />
            {/* Hero Section */}
            <section className="relative isolate pt-32 pb-20 sm:pt-40 sm:pb-24 bg-zinc-900 border-b border-zinc-200 overflow-hidden">
                <div className="absolute inset-0 -z-10 h-full w-full">
                    <img
                        src="/images/hero-bg.png"
                        alt="Business travel in Saudi Arabia"
                        className="h-full w-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                        Partner with Noorha Transport for <span className="text-vermilion">Eastern Province Travel</span>
                    </h1>
                    <p className="mt-6 text-xl text-zinc-300 max-w-2xl mx-auto">
                        Elevate your clients' experience with reliable chauffeured services in Dammam, Khobar, and Jubail. We specialize in cross-border Bahrain trips and executive corporate transport.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                            href="#contact-form"
                            className="rounded-full bg-vermilion px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#e64500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion transition-all"
                        >
                            Partner With Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            Elevate Your Travel Agency Services
                        </h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Provide your clients with the best transportation solution in the Kingdom.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
                        {[
                            {
                                title: "Airport Transfers",
                                description: "Seamless pickups from King Fahd International Airport (Dammam) with flight tracking and meet & greet.",
                                image: "/images/driver-ahmad.png",
                            },
                            {
                                title: "Cross-Border to Bahrain",
                                description: "Professional taxi service from Dammam, Khobar, and Jubail to Bahrain via King Fahd Causeway.",
                                image: "/images/dest-bahrain.png",
                            },
                            {
                                title: "Intercity to Riyadh",
                                description: "Comfortable long-distance travel from Eastern Province cities to Riyadh for business or leisure.",
                                image: "/images/dest-riyadh.png",
                            },
                            {
                                title: "Corporate Chauffeur",
                                description: "Flexible chauffeur services for business meetings, corporate events, and executive travel.",
                                image: "/images/benefit-relaxed.png",
                            },
                        ].map((service) => (
                            <div key={service.title} className="flex flex-col overflow-hidden rounded-2xl bg-zinc-50 transition-all hover:-translate-y-1 hover:shadow-lg">
                                <div className="h-48 w-full overflow-hidden">
                                    <img src={service.image} alt={service.title} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-xl font-bold text-black">{service.title}</h3>
                                    <p className="mt-2 flex-1 text-base text-zinc-600">{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonial Quote */}
            <section className="bg-white border-y border-zinc-200 py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center">
                        <div className="flex justify-center mb-8">
                            <img src="/images/customer-ashley.png" alt="Ashley Gray" className="h-20 w-20 rounded-full object-cover" />
                        </div>
                        <h2 className="text-2xl font-medium italic leading-relaxed text-zinc-900 sm:text-3xl">
                            "We especially value the reliability and professionalism of Noorha Transport. They are our go-to partner for all our corporate clients visiting Dammam. Their cross-border service to Bahrain is seamless."
                        </h2>
                        <div className="mt-8">
                            <p className="font-bold text-vermilion">Ashley Gray</p>
                            <p className="text-zinc-500">Corporate Travel Manager, Logistics Solutions KSA</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alternating Features */}
            <section className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">
                    {/* Feature 1 */}
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                        <div>
                            <h3 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Transparent, All-Inclusive Rates</h3>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                With Noorha Transport, what you see is what you get. Our prices in SAR are fixed and all-inclusive—covering taxes, tolls, and fees. No hidden costs for your clients or your agency.
                            </p>
                            <ul className="mt-8 space-y-4 text-zinc-600">
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-vermilion" />
                                    <span>Fixed prices for Dammam-Bahrain and Riyadh routes</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-vermilion" />
                                    <span>Includes airport parking fees</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-vermilion" />
                                    <span>VAT included in all quotes</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative overflow-hidden rounded-2xl bg-zinc-100 lg:order-last h-96">
                            <img
                                src="/images/benefit-pricing.png"
                                alt="Transparent pricing"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                        <div className="lg:order-last">
                            <h3 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Ready for Business</h3>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                Dammam and Jubail are the industrial heartbeats of the Kingdom. Whether it's a site visit to Aramco, a meeting at SABIC, or a conference in Khobar, our fleet is professionally maintained and punctual.
                            </p>
                            <ul className="mt-8 space-y-4 text-zinc-600">
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-vermilion" />
                                    <span>Guaranteed availability for corporate events</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Check className="h-5 w-5 text-vermilion" />
                                    <span>Specialized support during Conferences & Expos</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative overflow-hidden rounded-2xl bg-zinc-100 lg:order-first h-96">
                            <img
                                src="/images/dest-jubail.png"
                                alt="Jubail Industrial City"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
                        <div>
                            <h3 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Tailored for VIPs & Business Executives</h3>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                We understand the nuances of serving diverse clients. Our drivers are trained to provide VIP protocol for business executives, corporate delegations, and high-profile visitors to the Eastern Province.
                            </p>
                        </div>
                        <div className="relative overflow-hidden rounded-2xl bg-zinc-100 lg:order-last h-96">
                            <img
                                src="/images/driver-siraj.png"
                                alt="VIP Chauffeur Service"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Fleet Preview */}
            <section className="bg-zinc-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Our Modern Fleet</h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Top-tier vehicles ensuring comfort and safety on Saudi roads.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg">
                            <div className="aspect-[16/9] w-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop"
                                    alt="GMC Yukon"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-black">GMC Yukon / Chevrolet Tahoe</h3>
                                <p className="text-zinc-600">The standard for reliable family and executive transport.</p>
                            </div>
                        </div>
                        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg">
                            <div className="aspect-[16/9] w-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=2070&auto=format&fit=crop"
                                    alt="Luxury Sedan"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-black">Luxury Sedans</h3>
                                <p className="text-zinc-600">Toyota Camry, Hyundai Sonata, and Lexus ES for executive travel.</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 text-center">
                        <Link
                            href="/fleet"
                            className="inline-flex items-center gap-2 rounded-lg border-2 border-black px-6 py-3 text-sm font-bold text-black hover:bg-black hover:text-white transition-all"
                        >
                            View Full Fleet
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Benefits Icons */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            Experience Our Travel Agency Benefits
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: "Attractive Commissions",
                                icon: CreditCard,
                                desc: "Earn competitive commissions on every booking you make for your clients.",
                            },
                            {
                                title: "24/7 Agency Support",
                                icon: Clock,
                                desc: "Dedicated account managers available round-the-clock to assist you.",
                            },
                            {
                                title: "Instant Booking",
                                icon: Star,
                                desc: "Real-time availability and instant confirmation for peace of mind.",
                            },
                            {
                                title: "Safe & Sanitized",
                                icon: Shield,
                                desc: "Strict hygiene protocols ensuring the safety of your clients and executives.",
                            },
                            {
                                title: "Flight Tracking",
                                icon: Globe,
                                desc: "We track flights for KAIA, KKIA, and KFIA to handle delays automatically.",
                            },
                            {
                                title: "Trusted by Many",
                                icon: Users,
                                desc: "Join a network of successful travel agencies already partnering with us.",
                            },
                        ].map((benefit) => (
                            <div key={benefit.title} className="flex flex-col items-center text-center">
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                                    <benefit.icon className="h-8 w-8 text-vermilion" />
                                </div>
                                <h3 className="text-lg font-bold text-black">{benefit.title}</h3>
                                <p className="mt-2 text-base text-zinc-600">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <TravelAgencyContactForm />

            {/* Agency FAQ */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Common Questions</h2>
                    </div>
                    <div className="mx-auto max-w-3xl">
                        <Accordion items={[
                            {
                                question: "Do you offer commissions to travel agencies?",
                                answer: "Yes, we offer competitive commission rates for registered travel agencies. Contact us to set up your partner account and view our rate sheets."
                            },
                            {
                                question: "Can I book on behalf of my client?",
                                answer: "Absolutely. Our booking system allows you to enter your agency details for billing while providing the passenger's details for the driver."
                            },
                            {
                                question: "Do you provide white-label services?",
                                answer: "We offer white-label options where our drivers represent your brand. This includes using your agency's placard at airport pickups."
                            },
                            {
                                question: "How do I pay for bookings?",
                                answer: "We accept all major credit cards, bank transfers, and offer monthly invoicing for high-volume partners."
                            }
                        ]} />
                    </div>
                </div>
            </section>
            <Footer />
        </main >
    );
}

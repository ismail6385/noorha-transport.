import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Briefcase, Clock, Shield, Star, CheckCircle, Phone, Users, Calendar } from "lucide-react";

export const metadata = {
    title: "Corporate Transport & Business Travel Services | Noorha Transport",
    description: "Professional chauffeur and corporate transport services in Saudi Arabia. Monthly packages, executive vehicles, priority service for businesses."
};

const services = [
    {
        title: "Executive Chauffeur",
        description: "Dedicated professional driver for executives and VIPs",
        icon: Briefcase,
        features: ["Professional attire", "Discretion guaranteed", "Flexible hours", "Premium vehicles"]
    },
    {
        title: "Airport Transfers",
        description: "Reliable corporate airport pickup and drop-off services",
        icon: Clock,
        features: ["Flight tracking", "Meet & greet", "24/7 availability", "Fixed rates"]
    },
    {
        title: "Monthly Packages",
        description: "Cost-effective solutions for regular business travel",
        icon: Calendar,
        features: ["Discounted rates", "Priority booking", "Dedicated vehicles", "Flexible terms"]
    },
    {
        title: "Event Transportation",
        description: "Group transport for conferences, meetings, and corporate events",
        icon: Users,
        features: ["Multiple vehicles", "Coordination service", "On-time guarantee", "Professional drivers"]
    }
];

const benefits = [
    "Dedicated Account Manager",
    "Priority Booking",
    "Flexible Payment Terms",
    "Monthly Invoicing",
    "24/7 Support",
    "GPS Tracking",
    "Professional Drivers",
    "Premium Vehicles",
    "Customized Solutions",
    "Competitive Rates",
    "Reliable Service",
    "Corporate Discounts"
];

const packages = [
    {
        name: "Starter",
        hours: "40 hours/month",
        price: "Contact for Quote",
        features: [
            "Economy Sedan",
            "Business hours only",
            "Standard support",
            "Monthly billing"
        ]
    },
    {
        name: "Professional",
        hours: "80 hours/month",
        price: "Contact for Quote",
        popular: true,
        features: [
            "Luxury SUV",
            "Extended hours",
            "Priority support",
            "Dedicated driver",
            "Monthly billing"
        ]
    },
    {
        name: "Enterprise",
        hours: "Custom",
        price: "Contact for Quote",
        features: [
            "Executive SUV Fleet",
            "24/7 availability",
            "Account manager",
            "Multiple vehicles",
            "Flexible billing"
        ]
    }
];

const faqs = [
    {
        question: "How do corporate accounts work?",
        answer: "We set up a dedicated account for your company with authorized bookers. You get priority booking, monthly invoicing, and detailed usage reports."
    },
    {
        question: "Is there a minimum usage requirement?",
        answer: "No, we have no minimum usage requirements for opening a corporate account. We serve businesses of all sizes, from startups to large enterprises."
    },
    {
        question: "Can we request specific vehicle types?",
        answer: "Yes, you can specify vehicle preferences (e.g., Business Class Sedans, SUVs, or Vans) for each booking or set a default preference for your account."
    },
    {
        question: "Do you offer airport meet and greet?",
        answer: "Yes, our corporate airport transfer service includes meet and greet. Our driver will wait in the arrival hall with a name sign for your VIPs and guests."
    },
    {
        question: "Are your drivers background checked?",
        answer: "Absolutely. All our corporate chauffeurs undergo rigorous background checks, driving assessments, and customer service training."
    },
    {
        question: "Do you provide VAT invoices?",
        answer: "Yes, we provide fully compliant VAT tax invoices at the end of each billing cycle, making expense management simple for your finance team."
    }
];

export default function CorporateTransportPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[
                        { label: "Services", href: "/services/" },
                        { label: "Corporate Transport" }
                    ]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 py-16 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block bg-vermilion/10 text-vermilion px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                                    Business Solutions
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                                    Corporate Transport Services
                                </h1>
                                <p className="text-xl text-zinc-600 mb-8">
                                    Professional chauffeur and transportation solutions for businesses. Reliable, discreet, and tailored to your corporate needs.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <Shield className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Trusted by 50+</div>
                                            <div className="text-sm text-zinc-600">Corporate Clients</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Star className="h-6 w-6 text-vermilion" />
                                        <div>
                                            <div className="font-bold text-zinc-900">Premium Service</div>
                                            <div className="text-sm text-zinc-600">Executive Fleet</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href="/book/" className="rounded-full bg-vermilion px-8 py-3.5 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all text-center">
                                        Request Quote
                                    </Link>
                                    <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-8 py-3.5 text-base font-bold text-zinc-900 hover:bg-zinc-200 transition-all border border-zinc-200 text-center">
                                        Contact Sales
                                    </a>
                                </div>
                            </div>
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
                                    alt="Corporate Transport"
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
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Our Corporate Services</h2>
                            <p className="text-lg text-zinc-600">Comprehensive solutions for business transportation</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {services.map((service, index) => {
                                const Icon = service.icon;
                                return (
                                    <div key={index} className="bg-zinc-50 p-8 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow">
                                        <Icon className="h-12 w-12 text-vermilion mb-4" />
                                        <h3 className="font-bold text-2xl text-zinc-900 mb-3">{service.title}</h3>
                                        <p className="text-zinc-600 mb-6">{service.description}</p>
                                        <div className="grid grid-cols-2 gap-3">
                                            {service.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                                                    <span className="text-sm text-zinc-700">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Benefits */}
                <div className="bg-zinc-50 py-24 border-y border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Corporate Benefits</h2>
                            <p className="text-lg text-zinc-600">Why businesses choose Noorha Transport</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-zinc-200">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="text-zinc-900 font-medium text-sm">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Packages */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Monthly Packages</h2>
                            <p className="text-lg text-zinc-600">Flexible plans for every business size</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {packages.map((pkg, index) => (
                                <div key={index} className={`bg-white rounded-2xl border-2 p-8 ${pkg.popular ? 'border-vermilion shadow-xl' : 'border-zinc-200'} relative`}>
                                    {pkg.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-vermilion text-white px-4 py-1 rounded-full text-sm font-bold">
                                            Most Popular
                                        </div>
                                    )}
                                    <h3 className="text-2xl font-bold text-zinc-900 mb-2">{pkg.name}</h3>
                                    <p className="text-zinc-600 mb-6">{pkg.hours}</p>
                                    <div className="text-4xl font-bold text-vermilion mb-8">{pkg.price}</div>
                                    <ul className="space-y-3 mb-8">
                                        {pkg.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                <span className="text-zinc-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="/book/" className={`block text-center rounded-full px-6 py-3 font-bold transition-all ${pkg.popular ? 'bg-vermilion text-white hover:bg-[#e64500]' : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'}`}>
                                        Get Started
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Getting Started */}
                <div className="py-24 bg-zinc-50 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">How to Set Up Your Corporate Transport Account</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Start streamlining your business travel in 3 easy steps
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Consultation</h3>
                                <p className="text-zinc-600">
                                    Contact us to discuss your company's transport needs, estimated volume, and specific requirements for vehicles or billing.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Custom Proposal</h3>
                                <p className="text-zinc-600">
                                    We'll create a tailored package for you, whether it's a monthly retainer, pay-per-ride with discounts, or a dedicated fleet solution.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-vermilion text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-3">Account Activation</h3>
                                <p className="text-zinc-600">
                                    Once approved, we set up your portal access. You can start booking immediately with priority status and 30-day payment terms.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Corporate Tips */}
                <div className="py-24 bg-white border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Tips for Managing Corporate Ground Transport</h2>
                            <p className="mt-4 text-lg text-zinc-600">
                                Optimize your travel budget and safety
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">1</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Centralize Bookings</h3>
                                    <p className="text-zinc-600">
                                        Use a single provider for all your employees to gain better control over expenses, ensure duty of care, and leverage volume discounts.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">2</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Pre-Book Airport Transfers</h3>
                                    <p className="text-zinc-600">
                                        Avoid the queue and uncertainty. Pre-booked pickups ensure your executives are met on arrival and reach their meetings on time.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">3</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Set Clear Policies</h3>
                                    <p className="text-zinc-600">
                                        Define who is eligible for which vehicle class (e.g., Sedan vs. SUV) to maintain budget compliance without micromanagement.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0">
                                    <div className="bg-vermilion/10 text-vermilion w-12 h-12 rounded-full flex items-center justify-center font-bold">4</div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-zinc-900 mb-2">Verify Safety Standards</h3>
                                    <p className="text-zinc-600">
                                        Ensure your transport partner adheres to strict vehicle maintenance and driver vetting. This is crucial for liability and employee safety.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Industries */}
                <div className="bg-zinc-50 py-24 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Industries We Serve</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {["Oil & Gas", "Finance", "Technology", "Healthcare", "Consulting", "Manufacturing", "Real Estate", "Government"].map((industry, index) => (
                                <div key={index} className="bg-white p-6 rounded-xl border border-zinc-200 text-center">
                                    <div className="font-bold text-zinc-900">{industry}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Testimonial */}
                <div className="py-24">
                    <div className="mx-auto max-w-4xl px-6 lg:px-8">
                        <div className="bg-zinc-50 p-12 rounded-2xl border border-zinc-200">
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="h-6 w-6 fill-vermilion text-vermilion" />
                                ))}
                            </div>
                            <p className="text-xl text-zinc-700 mb-6 italic">
                                "Noorha Transport has been our trusted partner for executive transportation for over 2 years. Their professionalism, reliability, and attention to detail are unmatched. The monthly package has significantly streamlined our travel operations."
                            </p>
                            <div>
                                <div className="font-bold text-zinc-900">Ahmed Al-Rashid</div>
                                <div className="text-zinc-600">Operations Manager, Saudi Tech Solutions</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <Briefcase className="h-16 w-16 text-white mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Elevate Your Corporate Travel?</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Contact our corporate sales team for a customized quote and package.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/book/" className="rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                                Request Quote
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

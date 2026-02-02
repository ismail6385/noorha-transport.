import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import Accordion from "@/components/Accordion";

const faqs = [
    {
        question: "How do I book a taxi?",
        answer: "You can book via WhatsApp (+966 56 247 1583), call us directly, fill out the quote request form above, or email us at booking@noorhatransport.com. We respond within 2 hours."
    },
    {
        question: "What are your service areas?",
        answer: "We operate in the Eastern Province (Dammam, Khobar, Jubail), with cross-border service to Bahrain and intercity transfers to Riyadh. Airport pickups from King Fahd International Airport."
    },
    {
        question: "How much does it cost?",
        answer: "Pricing varies based on route, vehicle type, and time. Contact us for a custom quote. We offer competitive rates with no hidden fees. All prices are agreed upon before booking."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept cash, VISA, Mastercard, and MADA. Payment can be made to the driver at the end of your journey or pre-paid for corporate accounts."
    },
    {
        question: "Do you provide 24/7 service?",
        answer: "Yes! We operate 24 hours a day, 7 days a week, including weekends and holidays. Perfect for early morning flights or late-night arrivals."
    },
    {
        question: "Can you help with Bahrain border crossing?",
        answer: "Yes! Our drivers are experienced with King Fahd Causeway procedures. We assist with documentation and ensure smooth border crossing. Make sure you have valid travel documents."
    },
    {
        question: "What vehicles do you have?",
        answer: "We offer Economy Sedans (4 passengers), Luxury SUVs (6 passengers), Executive SUVs (6 passengers), and Passenger Vans (14 passengers). All vehicles are well-maintained and air-conditioned."
    },
    {
        question: "What is your cancellation policy?",
        answer: "Free cancellation up to 24 hours before scheduled pickup. Cancellations within 24 hours may incur a fee. Contact us as soon as possible if you need to cancel or reschedule."
    }
];

export const metadata = {
    title: "Contact Us - Noorha Transport | 24/7 Taxi Service in Eastern Province",
    description: "Contact Noorha Transport for taxi services in Dammam, Khobar, Jubail. Cross-border Bahrain trips, Riyadh transfers. Available 24/7. Call +966 56 247 1583 or WhatsApp.",
};

export default function ContactUs() {
    return (
        <main className="min-h-screen bg-white text-zinc-900">
            <Navbar />

            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-zinc-900 pt-24">
                {/* Background Image */}
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop"
                        alt="Contact Noorha Transport"
                        className="h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/80 via-zinc-900/60 to-zinc-900/90" />
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                    <Breadcrumbs items={[{ label: "Contact Us" }]} />

                    <div className="mx-auto max-w-3xl text-center mt-12">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                            Let's Get You Moving
                        </h1>
                        <p className="text-xl leading-8 text-zinc-300 mb-10">
                            Need a taxi in Eastern Province? Planning a trip to Bahrain or Riyadh? We're available 24/7 to assist you with bookings and custom quotes.
                        </p>

                        {/* Quick Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            <a
                                href="https://wa.me/966562471583"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-700 transition-all shadow-xl"
                            >
                                <MessageCircle className="h-6 w-6" />
                                WhatsApp Us Now
                            </a>
                            <a
                                href="tel:+966562471583"
                                className="flex items-center justify-center gap-2 bg-vermilion text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#e64500] transition-all shadow-xl"
                            >
                                <Phone className="h-6 w-6" />
                                Call +966 56 247 1583
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-white py-12 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Left - Contact Information */}
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-black mb-6">Contact Information</h2>
                            <p className="text-lg leading-8 text-zinc-600 mb-10">
                                Reach out to us through any of the following channels. Our team is ready to help you plan your journey.
                            </p>

                            <div className="space-y-8 text-zinc-900">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 shadow-sm">
                                    <MapPin className="h-6 w-6 text-vermilion mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-bold text-black text-lg">Main Office</h3>
                                        <p className="mt-1 text-zinc-600">2326 Al Awamiya Street, 6202 Ath Thuraya Dist</p>
                                        <p className="text-zinc-600">Al Qatif P.Code: 32645</p>
                                        <p className="text-zinc-600">Eastern Province, Kingdom of Saudi Arabia</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 shadow-sm">
                                    <Phone className="h-6 w-6 text-vermilion mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-bold text-black text-lg">Call or WhatsApp</h3>
                                        <p className="mt-1"><a href="https://wa.me/966562471583" className="hover:text-vermilion transition-colors font-medium text-black">+966 56 247 1583</a></p>
                                        <p className="text-sm text-zinc-500 mt-1">Available 24/7 for urgent bookings</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 shadow-sm">
                                    <Mail className="h-6 w-6 text-vermilion mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-bold text-black text-lg">Email Us</h3>
                                        <p className="mt-1"><a href="mailto:booking@noorhatransport.com" className="hover:text-vermilion transition-colors text-black">booking@noorhatransport.com</a></p>
                                        <p className="text-sm text-zinc-500 mt-1">Response within 2 hours</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 shadow-sm">
                                    <Clock className="h-6 w-6 text-vermilion mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-bold text-black text-lg">Operating Hours</h3>
                                        <p className="mt-1 text-zinc-600">24/7 - Always Available</p>
                                        <p className="text-sm text-zinc-500 mt-1">Including weekends and holidays</p>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="flex gap-4 pt-4">
                                    <a href="https://www.facebook.com/noorhatransport" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-100 rounded-lg hover:bg-vermilion hover:text-white transition-colors text-zinc-600">
                                        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.956-2.971 3.594v.576h4.982l-.532 3.667h-4.45v7.98h-4.946z" /></svg>
                                    </a>
                                    <a href="https://www.instagram.com/noorhatransport" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-100 rounded-lg hover:bg-vermilion hover:text-white transition-colors text-zinc-600">
                                        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                    </a>
                                    <a href="https://www.linkedin.com/company/noorha-transport" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-100 rounded-lg hover:bg-vermilion hover:text-white transition-colors text-zinc-600">
                                        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h5v-8.306c0-4.613 6.132-4.956 6.132 0v8.306h4.986v-10.02c0-6.196-8.082-5.968-11.15-2.946v-3.04z" /></svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl p-8 shadow-2xl border border-zinc-100">
                            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Request a Quote</h2>
                            <form action="#" method="POST" className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="first-name" className="block text-sm font-semibold text-zinc-900">
                                            First name *
                                        </label>
                                        <input
                                            type="text"
                                            name="first-name"
                                            id="first-name"
                                            required
                                            className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="last-name" className="block text-sm font-semibold text-zinc-900">
                                            Last name *
                                        </label>
                                        <input
                                            type="text"
                                            name="last-name"
                                            id="last-name"
                                            required
                                            className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-zinc-900">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        required
                                        placeholder="+966 5X XXX XXXX"
                                        className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-zinc-900">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-semibold text-zinc-900">
                                        Service Type *
                                    </label>
                                    <select
                                        name="service"
                                        id="service"
                                        required
                                        className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="airport">Dammam Airport Transfer</option>
                                        <option value="dammam-bahrain">Dammam to Bahrain</option>
                                        <option value="khobar-bahrain">Khobar to Bahrain</option>
                                        <option value="jubail-bahrain">Jubail to Bahrain</option>
                                        <option value="dammam-riyadh">Dammam to Riyadh</option>
                                        <option value="khobar-riyadh">Khobar to Riyadh</option>
                                        <option value="jubail-riyadh">Jubail to Riyadh</option>
                                        <option value="chauffeur">Chauffeur Service</option>
                                        <option value="corporate">Corporate Transport</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="pickup" className="block text-sm font-semibold text-zinc-900">
                                            Pickup Location
                                        </label>
                                        <input
                                            type="text"
                                            name="pickup"
                                            id="pickup"
                                            placeholder="e.g., Dammam Airport"
                                            className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="dropoff" className="block text-sm font-semibold text-zinc-900">
                                            Drop-off Location
                                        </label>
                                        <input
                                            type="text"
                                            name="dropoff"
                                            id="dropoff"
                                            placeholder="e.g., Manama, Bahrain"
                                            className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-zinc-900">
                                        Additional Details
                                    </label>
                                    <textarea
                                        name="message"
                                        id="message"
                                        rows={4}
                                        placeholder="Date, time, number of passengers, luggage, special requirements..."
                                        className="mt-2 block w-full rounded-md border-0 py-2.5 px-3.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion text-sm sm:leading-6 bg-white"
                                    />
                                </div>
                                <div>
                                    <button
                                        type="submit"
                                        className="block w-full rounded-md bg-vermilion px-3.5 py-2.5 text-center text-sm font-bold text-white shadow-sm hover:bg-[#e64500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion uppercase tracking-wide transition-all"
                                    >
                                        Request Quote
                                    </button>
                                </div>
                                <p className="text-xs text-zinc-500 text-center">
                                    We'll respond within 2 hours during business hours
                                </p>
                            </form>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="mt-24 border-t border-zinc-200 pt-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Frequently Asked Questions</h2>
                            <p className="text-lg text-zinc-600">Quick answers to common questions about our services</p>
                        </div>
                        <div className="max-w-3xl mx-auto">
                            <Accordion items={faqs} />
                        </div>
                        <div className="text-center mt-12">
                            <p className="text-zinc-600 mb-4">Still have questions?</p>
                            <a
                                href="https://wa.me/966562471583"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-bold hover:bg-green-700 transition-all"
                            >
                                <MessageCircle className="h-5 w-5" />
                                Ask on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Google Map Section */}
                    <div className="mt-24">
                        <h2 className="text-3xl font-bold text-zinc-900 mb-8 text-center">Find Our Office</h2>
                        <div className="rounded-2xl overflow-hidden shadow-xl border border-zinc-200">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.8!2d50.0!3d26.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDMwJzAwLjAiTiA1MMKwMDAnMDAuMCJF!5e0!3m2!1sen!2ssa!4v1234567890"
                                width="100%"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full"
                            ></iframe>
                        </div>
                        <p className="text-center text-sm text-zinc-500 mt-4">
                            2326 Al Awamiya Street, Al Qatif, Eastern Province, Saudi Arabia
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main >
    );
}


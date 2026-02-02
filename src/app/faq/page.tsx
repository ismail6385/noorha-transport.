import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";

export const metadata = {
    title: "Frequently Asked Questions | Noorha Transport",
    description: "Find answers to common questions about booking, pricing, services, and travel with Noorha Transport. Get help with your taxi and chauffeur service queries."
};

const faqCategories = [
    {
        category: "Booking & Reservations",
        questions: [
            {
                question: "How do I book a taxi with Noorha Transport?",
                answer: "You can book through our website using the online booking form, via WhatsApp at +966 56 247 1583, or by calling us directly. We recommend booking at least 24 hours in advance for guaranteed availability, especially for airport transfers and long-distance trips."
            },
            {
                question: "Can I book a taxi for the same day?",
                answer: "Yes! We accept same-day bookings based on availability. Contact us via WhatsApp or phone, and we'll do our best to accommodate your request. However, advance booking is recommended during peak seasons and holidays."
            },
            {
                question: "Do you offer round-trip services to Bahrain?",
                answer: "Absolutely! We offer round-trip services at discounted rates. Whether it's a day trip to Bahrain for shopping/business or a weekend getaway, we can arrange your complete itinerary with waiting time if needed."
            },
            {
                question: "How far in advance should I book?",
                answer: "For regular trips, 24 hours notice is ideal. For airport transfers, we recommend 48 hours. During Hajj, Umrah seasons, and holidays, booking 3-7 days in advance ensures vehicle availability."
            }
        ]
    },
    {
        category: "Pricing & Payment",
        questions: [
            {
                question: "How much does it cost to travel from Dammam to Bahrain?",
                answer: "Prices vary based on vehicle type and time of day. A standard sedan typically costs 200-250 SAR, while an SUV costs 300-350 SAR. Prices include the causeway toll but may vary during peak hours. Contact us for an exact quote."
            },
            {
                question: "Are tolls and fees included in the price?",
                answer: "Most tolls (like the King Fahd Causeway toll) are included in our quoted prices. However, we'll always inform you upfront if any additional fees apply. There are no hidden charges."
            },
            {
                question: "What payment methods do you accept?",
                answer: "We accept cash (SAR or BHD), bank transfers, and online payments. Payment can be made to the driver at the end of your journey or in advance via bank transfer for corporate bookings."
            },
            {
                question: "Do you offer discounts for regular customers?",
                answer: "Yes! We offer loyalty discounts for frequent travelers and special rates for corporate clients. Contact us to discuss monthly packages and bulk booking discounts."
            }
        ]
    },
    {
        category: "Services & Routes",
        questions: [
            {
                question: "Which routes do you cover?",
                answer: "We specialize in the Eastern Province and cross-border travel. Our primary routes are Dammam to Bahrain, Khobar to Bahrain, Jubail to Bahrain, and Dammam/Khobar to Riyadh. We also provide city-to-city transfers within the Eastern Region."
            },
            {
                question: "Do you provide airport transfer services?",
                answer: "Yes! We specialize in airport transfers to/from King Fahd International Airport (Dammam), King Abdulaziz International Airport (Jeddah), and Bahrain International Airport. We offer flight tracking and complimentary 60-minute waiting time."
            },
            {
                question: "Can you arrange Umrah transportation from the Eastern Province?",
                answer: "Yes, we arrange comfortable long-distance travel from Dammam, Khobar, or Jubail to Makkah and Madinah for Umrah pilgrims. We can provide large SUVs or vans for family groups to ensure a comfortable journey across the Kingdom."
            },
            {
                question: "Do you offer hourly rental services?",
                answer: "Yes, we offer hourly and daily rental services for city tours, business meetings, or shopping trips. Minimum rental is typically 4 hours. Contact us for hourly rates and availability."
            }
        ]
    },
    {
        category: "Vehicles & Comfort",
        questions: [
            {
                question: "What types of vehicles do you have?",
                answer: "Our fleet includes premium sedans (Toyota Camry, Hyundai Sonata), luxury SUVs (GMC Yukon, Chevrolet Tahoe), and passenger vans (Toyota Hiace). All vehicles are well-maintained, air-conditioned, and equipped with modern amenities."
            },
            {
                question: "How many passengers can fit in your vehicles?",
                answer: "Sedans accommodate 4 passengers, SUVs can fit 5-7 passengers, and our vans can carry up to 10 passengers. We also have luggage capacity details for each vehicle type on our Fleet page."
            },
            {
                question: "Are your vehicles clean and sanitized?",
                answer: "Yes! All vehicles are thoroughly cleaned and sanitized after each trip. We maintain high hygiene standards and conduct regular deep cleaning to ensure your safety and comfort."
            },
            {
                question: "Do your vehicles have WiFi and charging ports?",
                answer: "Most of our premium vehicles come equipped with USB charging ports. WiFi is available in select luxury vehicles. Please specify your requirements when booking."
            }
        ]
    },
    {
        category: "Cancellations & Changes",
        questions: [
            {
                question: "What is your cancellation policy?",
                answer: "Cancellations made 24+ hours before pickup are free. Cancellations within 24 hours may incur a 50% fee. No-shows are charged the full amount. We understand emergencies happen - contact us to discuss special circumstances."
            },
            {
                question: "Can I change my booking details?",
                answer: "Yes! You can modify your booking (date, time, pickup location) up to 12 hours before your scheduled trip at no extra charge. Contact us via WhatsApp or phone to make changes."
            },
            {
                question: "What happens if my flight is delayed?",
                answer: "We track all flights automatically. If your flight is delayed, we adjust the pickup time accordingly at no extra charge. We offer 60 minutes complimentary waiting time for airport pickups."
            }
        ]
    },
    {
        category: "Safety & Requirements",
        questions: [
            {
                question: "Are your drivers licensed and experienced?",
                answer: "Yes! All our drivers are professionally licensed, background-checked, and experienced. They undergo regular training and know all major routes, border procedures, and safety protocols."
            },
            {
                question: "What documents do I need for Bahrain travel?",
                answer: "For Saudi-Bahrain travel, you need a valid passport or GCC ID, Saudi Iqama (for residents), and a Bahrain visa if required. Our drivers can assist with border procedures but cannot arrange visas."
            },
            {
                question: "Are your vehicles insured?",
                answer: "Yes! All our vehicles carry comprehensive insurance covering passengers and third-party liability. Your safety is our top priority."
            },
            {
                question: "Can I travel with children? Do you provide car seats?",
                answer: "Yes, children are welcome! We can provide child car seats upon request (please specify age/size when booking). There's no additional charge for car seats."
            }
        ]
    }
];

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[{ label: "FAQ" }]} />
                </div>

                {/* Hero */}
                <div className="bg-zinc-50 pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">Frequently Asked Questions</h1>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                Find answers to common questions about our taxi and chauffeur services in the Eastern Province. Can't find what you're looking for? Contact us directly!
                            </p>
                        </div>
                    </div>
                </div>

                {/* FAQ Categories */}
                <div className="py-24">
                    <div className="mx-auto max-w-4xl px-6 lg:px-8">
                        {faqCategories.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="mb-16">
                                <h2 className="text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b-2 border-vermilion">
                                    {category.category}
                                </h2>
                                <Accordion items={category.questions} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Still Have Questions */}
                <div className="bg-zinc-50 py-16 border-t border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center mb-12">
                            <h2 className="text-3xl font-bold text-zinc-900 mb-4">Still Have Questions?</h2>
                            <p className="text-lg text-zinc-600">
                                Our team is here to help! Reach out through any of these channels.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            <a href="tel:+966562471583" className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow text-center">
                                <Phone className="h-10 w-10 text-vermilion mx-auto mb-4" />
                                <h3 className="font-bold text-zinc-900 mb-2">Call Us</h3>
                                <p className="text-zinc-600 text-sm">+966 56 247 1583</p>
                            </a>
                            <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow text-center">
                                <MessageCircle className="h-10 w-10 text-vermilion mx-auto mb-4" />
                                <h3 className="font-bold text-zinc-900 mb-2">WhatsApp</h3>
                                <p className="text-zinc-600 text-sm">Chat with us 24/7</p>
                            </a>
                            <a href="mailto:booking@noorhatransport.com" className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg transition-shadow text-center">
                                <Mail className="h-10 w-10 text-vermilion mx-auto mb-4" />
                                <h3 className="font-bold text-zinc-900 mb-2">Email Us</h3>
                                <p className="text-zinc-600 text-sm">booking@noorhatransport.com</p>
                            </a>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-vermilion py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Book Your Ride?</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Experience premium taxi service across Saudi Arabia and Bahrain.
                        </p>
                        <Link href="/book/" className="inline-block rounded-full bg-white px-8 py-3.5 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all">
                            Book Now
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

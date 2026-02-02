import { Plane, MapPin, Globe } from "lucide-react";
import Link from "next/link";

const services = [
    {
        title: "Cross-Border Taxi to Bahrain",
        description: "Professional taxi service from Dammam, Khobar, and Jubail to Bahrain via King Fahd Causeway. Our experienced drivers handle border formalities smoothly for a hassle-free journey.",
        features: ["Border crossing assistance", "King Fahd Causeway expertise", "Document guidance", "24/7 availability"],
        icon: Globe,
        image: "https://images.unsplash.com/photo-1549140600-78c9b8275e0e?q=80&w=2070&auto=format&fit=crop",
        link: "/services/dammam-to-bahrain-taxi",
    },
    {
        title: "Airport Taxi Service",
        description: "Seamless airport transfers to/from King Fahd International Airport (Dammam). Flight tracking, meet & greet service, and luggage assistance included as standard.",
        features: ["King Fahd Int'l Airport", "Flight delay monitoring", "60 mins free waiting", "All terminals covered"],
        icon: Plane,
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
        link: "/services/dammam-airport-taxi",
    },
    {
        title: "Intercity Taxi to Riyadh",
        description: "Comfortable intercity travel from Eastern Province to Riyadh. Experienced highway drivers, rest stops included, and door-to-door service for business or leisure trips.",
        features: ["Dammam to Riyadh", "Khobar to Riyadh", "Jubail to Riyadh", "Rest stop breaks"],
        icon: MapPin,
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
        link: "/services/dammam-to-riyadh-taxi",
    },
];

export default function SpecializedServices() {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">What We Offer</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Specialized Taxi Services in Eastern Province
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Tailored transportation solutions for Dammam, Khobar, Jubail, Bahrain & Riyadh routes.
                    </p>
                </div>

                <div className="mx-auto mt-16 space-y-12 lg:space-y-16">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`flex flex-col gap-8 lg:flex-row lg:items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Image */}
                            <div className="relative lg:w-1/2 overflow-hidden rounded-2xl">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="aspect-[16/10] w-full object-cover"
                                />

                                {/* Icon Badge */}
                                <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-vermilion text-white shadow-lg">
                                    <service.icon className="h-7 w-7" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="lg:w-1/2">
                                <h3 className="text-2xl font-bold tracking-tight text-black sm:text-3xl mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-base leading-7 text-zinc-600 mb-6">
                                    {service.description}
                                </p>

                                {/* Features Grid */}
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2">
                                            <svg className="h-5 w-5 text-vermilion flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-sm text-zinc-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <Link
                                    href={service.link}
                                    className="inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#e64500] transition-all"
                                >
                                    Learn More
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

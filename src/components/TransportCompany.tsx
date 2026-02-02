import Link from "next/link";
import { Truck, Building2, Plane, MapPin, Users, Clock } from "lucide-react";

const services = [
    {
        icon: Truck,
        title: "Transport Services",
        description: "Complete transportation services for individuals and businesses in Saudi Arabia"
    },
    {
        icon: Plane,
        title: "Airport Transportation",
        description: "Reliable airport transport services to Dammam Airport (DMM) and Bahrain Airport"
    },
    {
        icon: Building2,
        title: "Corporate Transport",
        description: "Professional transportation company services for businesses and executives"
    },
    {
        icon: MapPin,
        title: "Local Transport",
        description: "Local transportation services near you in Dammam, Khobar, and Jubail"
    },
    {
        icon: Users,
        title: "Private Transportation",
        description: "Private transport services with professional drivers for any occasion"
    },
    {
        icon: Clock,
        title: "24/7 Transport Service",
        description: "Round-the-clock transport service available anywhere in Eastern Province"
    }
];

export default function TransportCompany() {
    return (
        <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header with keywords */}
                <div className="text-center mb-16">
                    <span className="inline-block bg-vermilion/10 text-vermilion px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        Leading Transport Company
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
                        Best Transportation Company in Eastern Province
                    </h2>
                    <p className="text-lg text-zinc-600 max-w-3xl mx-auto">
                        Noorha is your trusted <strong>transport company in Saudi Arabia</strong>. We provide comprehensive <strong>transportation services</strong> including taxi, cab, and private car transport across Dammam, Khobar, Jubail, Dhahran, and Bahrain.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="p-6 bg-zinc-50 rounded-2xl hover:bg-vermilion/5 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-vermilion/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-vermilion transition-colors">
                                <service.icon className="w-6 h-6 text-vermilion group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                            <p className="text-zinc-600 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>

                {/* Keywords rich content */}
                <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-3xl p-8 md:p-12 text-white">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">
                                Your Trusted Transportation Partner
                            </h3>
                            <p className="text-zinc-300 mb-4">
                                Looking for a <strong>transportation company near you</strong>? Noorha Transport offers complete <strong>vehicle transport services in KSA</strong>. Whether you need car transportation, airport transport, or private transportation services, we've got you covered.
                            </p>
                            <p className="text-zinc-300 mb-6">
                                As the <strong>best transport company in Saudi Arabia</strong>, we serve the entire Eastern Province with reliable <strong>transport services near you</strong>.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Transport Company</span>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Transportation Services</span>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Airport Transport</span>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Car Transport Service</span>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">Private Transportation</span>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="inline-block bg-white/10 rounded-2xl p-8">
                                <p className="text-4xl font-bold text-vermilion mb-2">10,000+</p>
                                <p className="text-zinc-300">Happy Customers</p>
                                <p className="text-sm text-zinc-400 mt-4">
                                    Trusted transportation company in Dammam, Khobar & Jubail
                                </p>
                            </div>
                            <Link
                                href="/book"
                                className="inline-block mt-6 bg-vermilion hover:bg-vermilion/90 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
                            >
                                Book Transport Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

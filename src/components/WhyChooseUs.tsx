import { Shield, Clock, DollarSign, Award, CheckCircle, Users } from "lucide-react";

const services = [
    {
        title: "Airport Transfers",
        description: "Door-to-door service to all major airports in Saudi Arabia",
        icon: Shield,
        link: "/services/airport-transfers",
    },
    {
        title: "City-to-City",
        description: "Comfortable intercity rides between Eastern Province cities",
        icon: Clock,
        link: "/services",
    },
    {
        title: "Border Crossing",
        description: "Hassle-free transfers to Bahrain via King Fahd Causeway",
        icon: DollarSign,
        link: "/services/dammam-to-bahrain-taxi",
    },
    {
        title: "Corporate Travel",
        description: "Business travel solutions for companies and executives",
        icon: Award,
        link: "/travel-agencies",
    },
    {
        title: "Event Transport",
        description: "Group transportation for events, weddings, and conferences",
        icon: Users,
        link: "/services",
    },
    {
        title: "24/7 Support",
        description: "Round-the-clock customer service via WhatsApp and phone",
        icon: CheckCircle,
        link: "/contact-us",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-zinc-50 py-16 sm:py-24 border-t border-zinc-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                        Why Choose Noorha Transport?
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600 max-w-2xl">
                        Your first choice for traveling anywhere! We are specialized in providing high quality taxi service.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <a
                            key={index}
                            href={service.link}
                            className="group flex items-start gap-4 p-6 bg-white rounded-xl border border-zinc-100 hover:border-vermilion/30 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-vermilion/10 flex items-center justify-center group-hover:bg-vermilion transition-colors">
                                <service.icon className="h-6 w-6 text-vermilion group-hover:text-white transition-colors" />
                            </div>
                            <div>
                                <h3 className="font-bold text-zinc-900 group-hover:text-vermilion transition-colors">
                                    {service.title}
                                </h3>
                                <p className="mt-1 text-sm text-zinc-600">
                                    {service.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

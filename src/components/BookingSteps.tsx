import { Clock, Shield, CheckCircle } from "lucide-react";

const benefits = [
    {
        title: "Enjoy hassle-free trips anywhere",
        description: "Pre-book your ride and enjoy a stress-free journey. No waiting, no surge pricing, just reliable transport.",
        icon: Clock,
        image: "/images/benefit-relaxed.png",
    },
    {
        title: "Your safety is our priority",
        description: "All drivers are vetted, vehicles are sanitized, and we track every journey for your peace of mind.",
        icon: Shield,
        image: "/images/benefit-safety.png",
    },
    {
        title: "Transparent pricing guaranteed",
        description: "No hidden charges. The price you see is the price you pay. Get instant quotes for any route.",
        icon: CheckCircle,
        image: "/images/benefit-pricing.png",
    },
];

export default function BookingSteps() {
    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="group">
                            {/* Image */}
                            <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden mb-6 shadow-md hover:shadow-xl transition-all duration-300">
                                <img
                                    src={benefit.image}
                                    alt={benefit.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-vermilion transition-colors">
                                {benefit.title}
                            </h3>
                            <p className="text-base text-zinc-600 leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
